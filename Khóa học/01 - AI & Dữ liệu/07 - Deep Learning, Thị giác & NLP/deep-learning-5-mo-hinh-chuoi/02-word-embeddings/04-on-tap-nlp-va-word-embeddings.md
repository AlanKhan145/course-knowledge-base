---
id: "dl5--09"
title: "Ôn tập: NLP và word embeddings"
description: "Sau bài này bạn hệ thống lại được word embeddings, word2vec, GloVe, phân loại cảm xúc và khử thiên lệch, rồi tự kiểm tra bằng đề ôn tập."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "word-embeddings", "word2vec", "glove", "nlp"]
objectives:
  - "Giải thích được vì sao embeddings giúp mô hình tổng quát hóa tốt hơn vector one-hot"
  - "So sánh được skip-gram, CBOW, negative sampling và GloVe"
  - "Tính được độ tương đồng cosine, phép loại suy và phân phối lấy mẫu từ âm trên ví dụ nhỏ"
  - "Vận dụng được embeddings vào phân loại cảm xúc và nêu được các bước khử thiên lệch"
prerequisites:
  - "Bài trước: Ứng dụng embeddings: cảm xúc và khử thiên lệch"
assessment: true
---

# Ôn tập: NLP và word embeddings

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module về cách biểu diễn từ bằng vector, cách học các vector đó và cách dùng chúng. Bạn ôn thuật ngữ, gỡ các chỗ dễ nhầm rồi tự kiểm tra bằng đề ôn tập.

## 1. Tổng quan

Module này trả lời một câu hỏi: làm sao để máy biết "táo" gần với "cam" hơn là gần với "vua"? Câu trả lời đi qua ba chặng.

- **Biểu diễn:** thay vector one-hot bằng **word embeddings** (vector nhúng từ), ngắn hơn nhiều và mang thông tin ngữ nghĩa.
- **Học:** dùng mô hình ngôn ngữ, **word2vec**, **negative sampling** hoặc **GloVe** để học ma trận embedding từ lượng văn bản lớn.
- **Ứng dụng:** phân loại cảm xúc, chuyển giao sang bài toán ít dữ liệu, và giảm thiên lệch mà embeddings học phải từ văn bản.

## 2. Mục tiêu học tập

- [ ] Giải thích được hạn chế của one-hot và lợi ích của embeddings
- [ ] So sánh được các cách học embeddings: skip-gram, CBOW, negative sampling, GloVe
- [ ] Tính tay được cosine similarity, phép loại suy và xác suất lấy mẫu từ âm
- [ ] Chọn được mô hình phân loại cảm xúc phù hợp và mô tả được cách khử thiên lệch

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong ba bài của module:

- [Word embeddings](./01-word-embeddings.md)
- [Word2vec, negative sampling và GloVe](./02-word2vec-negative-sampling-va-glove.md)
- Bài trước: [Ứng dụng embeddings: cảm xúc và khử thiên lệch](./03-ung-dung-embeddings-cam-xuc-va-khu-thien-lech.md)

Ngoài ra, bạn cần nhớ phép nhân ma trận, hàm softmax, hàm sigmoid và cách một RNN đọc chuỗi theo từng bước.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Vector one-hot"] --> B["Ma trận embedding E"]
    C["Skip-gram và CBOW"] --> B
    D["Negative sampling"] --> C
    F["GloVe và đồng xuất hiện"] --> B
    B --> G["Vector embedding của từ"]
    G --> H["Loại suy và độ tương đồng"]
    G --> I["Phân loại cảm xúc"]
    G --> J["Khử thiên lệch"]
```

Vector one-hot đóng vai trò chỉ số để lấy đúng một cột của ma trận $E$. Ma trận này được học bằng word2vec hoặc GloVe. Negative sampling là cách làm cho việc huấn luyện skip-gram rẻ hơn nhiều. Khi đã có vector, ta dùng chúng để đo quan hệ giữa các từ, làm đầu vào cho bộ phân loại, hoặc chỉnh lại để bớt thiên lệch.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Word embedding** (vector nhúng từ) | Vector số biểu diễn một từ; từ có nghĩa hoặc cách dùng gần nhau thì vector gần nhau | "apple" nằm gần "orange" |
| **One-hot encoding** (mã hóa one-hot) | Vector dài bằng từ vựng, có một số 1 và còn lại là 0 | Từ vựng 10.000 từ cho vector 10.000 chiều |
| **Featurized representation** (biểu diễn theo đặc trưng) | Mô tả từ qua nhiều đặc trưng như giới tính, vương giả, thực phẩm, tuổi tác | "king" có giá trị vương giả cao |
| **Embedding matrix** (ma trận embedding) | Ma trận $E$ cỡ $d \times V$, mỗi cột là vector của một từ; $e_i = E\,o_i$ | $300 \times 10000$ |
| **Unknown token** (token từ lạ) | Ký hiệu chung cho từ không có trong từ vựng | Thêm vào thì $E$ cỡ $300 \times 10001$ |
| **t-SNE** | Thuật toán giảm chiều phi tuyến để vẽ embeddings lên 2D hoặc 3D | Nhóm con vật, nhóm con số tụ lại |
| **Transfer learning** (học chuyển giao) | Dùng embeddings học từ dữ liệu lớn cho bài toán ít dữ liệu nhãn | NER với tập nhãn nhỏ |
| **Fine-tuning** (tinh chỉnh) | Cập nhật tiếp embeddings bằng dữ liệu của bài toán mới, khi dữ liệu đủ lớn | Tinh chỉnh $E$ cho bài đánh giá sản phẩm |
| **Analogy reasoning** (suy luận loại suy) | Tìm từ $w$ hoàn thành quan hệ "a với b như c với w" | man, woman, king, queen |
| **Cosine similarity** (độ tương đồng cosine) | $\frac{u^T v}{\Vert u\Vert \, \Vert v\Vert}$, nằm trong khoảng từ -1 đến 1 | Cùng hướng cho giá trị 1 |
| **Euclidean distance** (khoảng cách Euclid) | $\Vert u - v\Vert$, hoặc bình phương của nó; đo độ khác nhau | Hai vector trùng nhau cho 0 |
| **Neural language model** (mô hình ngôn ngữ nơ-ron) | Mạng đoán từ tiếp theo, qua đó học luôn $E$ | "I want a glass of orange" rồi đoán "juice" |
| **Word2vec** | Họ thuật toán đơn giản để học embeddings, gồm skip-gram và CBOW | Do Tomas Mikolov và cộng sự đề xuất |
| **Skip-gram** | Từ một từ ngữ cảnh, đoán một từ mục tiêu trong cửa sổ quanh nó | "orange" đoán "juice" |
| **CBOW** (Continuous Bag of Words) | Từ các từ xung quanh, đoán từ ở giữa | "a glass of ... juice" đoán "orange" |
| **Hierarchical softmax** (softmax phân cấp) | Thay softmax phẳng bằng cây nhị phân, chi phí từ $O(V)$ còn khoảng $O(\log V)$ | Từ phổ biến đặt gần gốc cây |
| **Negative sampling** (lấy mẫu âm) | Biến bài toán thành nhiều phân loại nhị phân: một cặp thật và $k$ cặp nhiễu | ("orange", "juice") nhãn 1, ("orange", "king") nhãn 0 |
| **GloVe** (Global Vectors) | Học vector từ số lần đồng xuất hiện $X_{ij}$ của các cặp từ | Do Pennington, Socher và Manning phát triển |
| **Sentiment classification** (phân loại cảm xúc) | Xác định thái độ của đoạn văn, ví dụ tích cực hay tiêu cực | Đánh giá quán ăn |
| **Bias direction** (hướng thiên lệch) | Hướng trong không gian vector gắn với một thuộc tính như giới tính | Trung bình của $e_{he} - e_{she}$, $e_{male} - e_{female}$ |
| **Neutralization** (trung hòa) | Bỏ thành phần theo hướng thiên lệch khỏi từ không mang giới tính theo định nghĩa | "doctor", "babysitter" |
| **Equalization** (cân bằng) | Chỉnh cặp từ giới tính để mỗi từ trung hòa cách đều hai từ trong cặp | "grandmother" và "grandfather" |

Ba công thức nên thuộc. Skip-gram dùng softmax trên toàn từ vựng:

$$P(t \mid c) = \frac{\exp(\theta_t^T e_c)}{\sum_{j=1}^{V} \exp(\theta_j^T e_c)}$$

Negative sampling dùng hồi quy logistic cho từng cặp, với từ âm được lấy theo tần suất $f(w)$ mũ 3/4:

$$P(y=1 \mid c, t) = \sigma(\theta_t^T e_c), \qquad P(w_i) = \frac{f(w_i)^{3/4}}{\sum_{j=1}^{V} f(w_j)^{3/4}}$$

GloVe cực tiểu hóa bình phương sai lệch có trọng số, trong đó cặp có $X_{ij} = 0$ nhận trọng số bằng 0:

$$J = \sum_{i=1}^{V}\sum_{j=1}^{V} f(X_{ij})\left(\theta_i^T e_j + b_i + b'_j - \log X_{ij}\right)^2$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức GloVe đầy đủ có thêm hai hệ số chệch $b_i$ và $b'_j$, không chỉ có $\theta_i^T e_j - \log X_{ij}$.
> Ma trận $E$ được viết thống nhất là $d \times V$ để phép nhân $E\,o_i$ hợp kích thước.
> Trong câu "I drank a glass of orange juice in the morning", từ "morning" đứng sau "orange" 4 vị trí, không phải 5.

## 6. Ví dụ minh họa

Ba câu dưới đây lấy từ đề ở mục 8. Bạn nên thử tự làm trước khi đọc lời giải.

### Giải mẫu câu 4: phép loại suy

Đề cho vector hai chiều (giới tính, vương giả) và hỏi "man" với "woman" như "king" với từ nào.

1. Viết quan hệ cần có: $e_{man} - e_{woman} \approx e_{king} - e_w$.
2. Chuyển vế: $e_w \approx e_{king} - e_{man} + e_{woman}$.
3. Tính tay: chiều một là $-0{,}95 - (-1) + 1 = 1{,}05$; chiều hai là $0{,}93 - 0{,}01 + 0{,}02 = 0{,}94$.
4. So với các ứng viên: "queen" $(0{,}97;\ 0{,}95)$ gần $(1{,}05;\ 0{,}94)$ nhất. "prince" sai dấu ở chiều giới tính, "girl" thiếu chiều vương giả, "apple" sai cả hai.

Đoạn mã sau làm lại phép tìm này bằng cosine similarity:

```python
import numpy as np

vectors = {
    "man": np.array([-1.00, 0.01]),
    "woman": np.array([1.00, 0.02]),
    "king": np.array([-0.95, 0.93]),
    "queen": np.array([0.97, 0.95]),
    "prince": np.array([-0.96, 0.85]),
    "girl": np.array([0.98, 0.03]),
    "apple": np.array([0.00, -0.01]),
}

def cosine(u, v):
    return float(u @ v / (np.linalg.norm(u) * np.linalg.norm(v)))

target = vectors["king"] - vectors["man"] + vectors["woman"]
candidates = [w for w in vectors if w not in {"man", "woman", "king"}]
best = max(candidates, key=lambda w: cosine(vectors[w], target))
print(best)
```

Lưu ý ta loại ba từ đã có trong đề khỏi danh sách ứng viên. Nếu không, chính "king" có thể lọt vào kết quả ở những bộ vector thực tế.

### Giải mẫu câu 7: lấy mẫu từ âm

Hai từ có tần suất đếm được là 16 và 1.

1. Nâng lũy thừa 3/4: $16^{3/4} = 8$ và $1^{3/4} = 1$.
2. Chuẩn hóa: xác suất của từ thứ nhất là $8/(8+1) = 8/9$.
3. Loại phương án sai: $16/17$ là lấy đúng theo tần suất, $1/2$ là lấy đều, $4/5$ là dùng lũy thừa 1/2.

Kết quả $8/9$ nằm giữa lấy đều và lấy theo tần suất. Đó chính là mục đích của số mũ 3/4: giảm bớt ưu thế của từ phổ biến mà không xóa hẳn nó.

### Giải mẫu câu 12: khử thiên lệch

Câu này yêu cầu phân biệt từ cần trung hòa với từ mang giới tính theo định nghĩa.

1. Hỏi: nghĩa của từ có bắt buộc gắn với một giới không? "grandmother" có, "doctor" thì không.
2. Từ không bắt buộc gắn giới được trung hòa. Với hướng thiên lệch $g$, phép chiếu là $e' = e - \frac{e^T g}{\Vert g\Vert^2}\, g$.
3. Cặp bắt buộc gắn giới được cân bằng, không bị trung hòa. Nếu trung hòa "grandmother", ta xóa mất phần nghĩa đúng của nó.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Vector one-hot và embedding | One-hot chỉ cho biết đó là từ nào; embedding cho biết từ đó giống từ nào |
| Ma trận $E$ và một vector $e_i$ | $E$ chứa vector của cả từ vựng; $e_i$ là một cột của $E$ |
| Skip-gram và CBOW | Skip-gram: một từ ngữ cảnh đoán từ gần đó. CBOW: nhiều từ xung quanh đoán từ giữa |
| $\theta_t$ và $e_c$ | $e_c$ là vector của từ ngữ cảnh; $\theta_t$ là vector tham số của từ mục tiêu |
| Negative sampling và hierarchical softmax | Cách đầu đổi mục tiêu thành vài bài toán nhị phân; cách sau tính xác suất qua cây |
| Cosine similarity và khoảng cách Euclid | Cosine càng lớn càng giống; khoảng cách càng nhỏ càng giống |
| Trung hòa và cân bằng | Trung hòa tác động lên từng từ không mang giới; cân bằng tác động lên cặp từ mang giới |

Một số lỗi khác:

- Tưởng mỗi chiều của embedding học được luôn có tên rõ ràng như "giới tính". Bảng đặc trưng chỉ để minh họa trực giác. Các chiều học được thường khó diễn giải.
- Nói khoảng cách giữa các vector one-hot bằng 0. Thực ra tích vô hướng của hai từ khác nhau bằng 0, còn khoảng cách Euclid giữa chúng luôn là $\sqrt{2}$.
- Làm phép loại suy trên hình t-SNE. Phép chiếu này không giữ quan hệ hình bình hành.
- Lấy trung bình vector rồi mong mô hình hiểu phủ định. Phép trung bình bỏ mất trật tự từ.

> [!TIP] Mẹo nhớ
> Gặp câu về kích thước, hãy viết ra cỡ của từng ma trận: $(d \times V)$ nhân $(V \times 1)$ cho $(d \times 1)$.
> Khi lập trình, người ta tra thẳng cột của $E$ thay vì nhân với vector one-hot, vì phép nhân đó tốn công vô ích.

## 8. Câu hỏi ôn tập

### Câu 1

Hạn chế chính của biểu diễn one-hot khi muốn mô hình tổng quát hóa từ "orange juice" sang "apple juice" là gì?

A. Vector one-hot không cho phép phân biệt hai từ khác nhau trong từ vựng  
B. Mọi cặp từ khác nhau đều cách nhau như nhau nên không lộ ra từ nào giống từ nào  
C. Vector one-hot chỉ dùng được cho danh từ, không dùng được cho tính từ và động từ  
D. Vector one-hot có số chiều quá thấp nên không đủ chỗ chứa hết nghĩa của từ  

**Đáp án:** B. **Giải thích:** Tích vô hướng của hai vector one-hot khác nhau bằng 0 và khoảng cách giữa chúng như nhau, nên "apple" không gần "orange" hơn từ nào khác. A sai vì one-hot phân biệt từ rất rõ. C sai vì mọi loại từ đều mã hóa được. D sai vì one-hot có số chiều rất cao.

### Câu 2

Từ vựng gồm 10.000 từ, thêm một token cho từ lạ. Mỗi từ có embedding 300 chiều và $e_i = E\,o_i$. Ma trận $E$ có kích thước nào?

A. $10001 \times 10001$  
B. $300 \times 10000$  
C. $300 \times 10001$  
D. $10001 \times 1$  

**Đáp án:** C. **Giải thích:** $E$ có số hàng bằng số chiều embedding và số cột bằng số mục trong từ vựng, tức $300 \times 10001$. A là ma trận vuông theo từ vựng, không tạo ra vector 300 chiều. B quên token từ lạ. D là kích thước của vector one-hot.

### Câu 3

Cho $u = (3, 4)$ và $v = (4, 3)$. Độ tương đồng cosine của hai vector là bao nhiêu?

A. 0,96  
B. 24  
C. 0,48  
D. 1,00  

**Đáp án:** A. **Giải thích:** Tính tay: $u^T v = 12 + 12 = 24$, độ dài mỗi vector bằng 5, nên cosine bằng $24/25 = 0{,}96$. B mới là tích vô hướng, chưa chia độ dài. C chia nhầm cho tổng bình phương độ dài là 50. D chỉ đúng khi hai vector cùng hướng.

### Câu 4

Embedding hai chiều (giới tính, vương giả): man $(-1; 0{,}01)$, woman $(1; 0{,}02)$, king $(-0{,}95; 0{,}93)$. "man" với "woman" như "king" với từ nào?

A. prince $(-0{,}96; 0{,}85)$  
B. girl $(0{,}98; 0{,}03)$  
C. apple $(0; -0{,}01)$  
D. queen $(0{,}97; 0{,}95)$  

**Đáp án:** D. **Giải thích:** $e_{king} - e_{man} + e_{woman} = (1{,}05; 0{,}94)$, gần "queen" nhất. "prince" vẫn ở phía nam của chiều giới tính. "girl" đúng giới nhưng không có tính vương giả. "apple" không khớp chiều nào.

### Câu 5

(chọn nhiều) Trong câu "I drank a glass of orange juice in the morning", lấy "orange" làm từ ngữ cảnh với cửa sổ 2 từ mỗi bên. Những từ nào có thể là từ mục tiêu?

A. juice  
B. glass  
C. morning  
D. in  

**Đáp án:** A, B, D. **Giải thích:** Hai từ đứng trước "orange" là "glass" và "of", hai từ đứng sau là "juice" và "in". "morning" cách "orange" 4 vị trí nên nằm ngoài cửa sổ.

### Câu 6

Một mô hình skip-gram dùng negative sampling với từ vựng 10.000 từ và $k = 4$. Với mỗi cặp dương, có bao nhiêu bộ phân loại nhị phân được cập nhật?

A. 4  
B. 5  
C. 9.999  
D. 10.000  

**Đáp án:** B. **Giải thích:** Mỗi lượt cập nhật $k + 1 = 5$ bộ phân loại: một cho cặp dương và bốn cho cặp âm. A quên cặp dương. C và D tương ứng với việc đụng tới gần như cả từ vựng, điều mà negative sampling muốn tránh.

### Câu 7

Giả sử từ vựng chỉ có hai từ với số lần xuất hiện là 16 và 1. Lấy mẫu từ âm theo tần suất mũ 3/4 thì xác suất chọn từ thứ nhất là bao nhiêu?

A. $16/17$  
B. $1/2$  
C. $8/9$  
D. $4/5$  

**Đáp án:** C. **Giải thích:** $16^{3/4} = 8$ và $1^{3/4} = 1$, nên xác suất là $8/9$. A lấy theo tần suất thô. B lấy đều hai từ. D dùng lũy thừa 1/2 thay vì 3/4.

### Câu 8

Đúng hay sai: Trong GloVe, nếu ngữ cảnh chỉ gồm từ đứng ngay trước từ đang xét thì số đếm đồng xuất hiện luôn đối xứng, tức $X_{ij} = X_{ji}$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ngữ cảnh một phía phụ thuộc thứ tự, nên số lần $i$ đứng trước $j$ thường khác số lần $j$ đứng trước $i$. Tính đối xứng có được khi cửa sổ lấy đều cả hai phía.

### Câu 9

Đúng hay sai: Sau khi chiếu embeddings 300 chiều xuống 2 chiều bằng t-SNE, các quan hệ loại suy dạng hình bình hành vẫn được bảo đảm giữ nguyên.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** t-SNE là phép biến đổi phi tuyến, chủ yếu giữ các điểm lân cận ở gần nhau. Khoảng cách xa và hướng giữa các vector có thể bị bóp méo, nên phép loại suy cần tính trong không gian gốc.

### Câu 10

Giả sử chị Lan cần nhận diện tên người trong văn bản nhưng chỉ có một tập nhãn nhỏ. Cách làm nào hợp lý nhất?

A. Dùng embeddings học sẵn từ kho văn bản lớn, rồi huấn luyện bộ nhận diện trên tập nhãn  
B. Dùng vector one-hot để mô hình không bị ảnh hưởng bởi dữ liệu bên ngoài bài toán  
C. Khởi tạo ma trận embedding ngẫu nhiên và học toàn bộ chỉ từ tập nhãn nhỏ đang có  
D. Vẽ embeddings bằng t-SNE rồi dùng tọa độ 2 chiều làm đầu vào duy nhất cho bộ nhận diện  

**Đáp án:** A. **Giải thích:** Embeddings học sẵn mang kiến thức về từ hiếm và từ gần nghĩa sang bài toán ít dữ liệu. B mất khả năng tổng quát hóa giữa các từ. C không đủ dữ liệu để học vector tốt. D bỏ đi phần lớn thông tin vì t-SNE dùng để trực quan hóa.

### Câu 11

Giả sử một quán ăn dùng mô hình lấy trung bình embeddings rồi qua softmax. Câu "Không hề ngon, không hề sạch, chẳng có gì tốt" bị đoán là tích cực. Thay đổi nào xử lý đúng nguyên nhân?

A. Tăng số chiều embedding để phép trung bình giữ được thứ tự các từ trong câu  
B. Thay phép trung bình bằng phép cộng để các từ phủ định có trọng số lớn hơn  
C. Bỏ các từ "không" và "chẳng" để câu ngắn hơn và bộ phân loại đỡ bị nhiễu  
D. Đưa lần lượt các embedding vào một RNN rồi phân loại từ trạng thái cuối  

**Đáp án:** D. **Giải thích:** Lỗi đến từ việc mất trật tự từ, và RNN đọc tuần tự nên học được phủ định đi với từ nào. A sai vì trung bình ở mọi số chiều đều không phụ thuộc thứ tự. B cũng không phụ thuộc thứ tự. C làm mất chính thông tin phủ định.

### Câu 12

(chọn nhiều) Khi khử thiên lệch giới tính theo hướng thiên lệch đã xác định, những phát biểu nào đúng?

A. "doctor" và "babysitter" là những từ nên được trung hòa  
B. "grandmother" và "grandfather" nên được trung hòa để hai vector trùng nhau  
C. Sau khi cân bằng, "babysitter" cách đều "grandmother" và "grandfather"  
D. Chỉ cần xóa "he" và "she" khỏi từ vựng là thiên lệch tự mất hết  

**Đáp án:** A, C. **Giải thích:** Nghề nghiệp không gắn giới theo định nghĩa nên được trung hòa, còn cân bằng làm từ trung hòa cách đều hai từ trong cặp. B sai vì hai từ này mang giới tính theo nghĩa và phải giữ khác biệt đó. D sai vì thiên lệch nằm trong vị trí vector của nhiều từ khác.

### Câu 13

Tự luận ngắn: Vì sao softmax đầy đủ trong skip-gram chậm, và negative sampling giải quyết bằng cách nào?

**Đáp án:** Mẫu số của softmax phải cộng qua toàn bộ từ vựng ở mỗi ví dụ huấn luyện. Negative sampling thay bằng $k + 1$ bài toán hồi quy logistic gồm một cặp thật và $k$ cặp nhiễu, nên chỉ cập nhật một phần rất nhỏ tham số đầu ra.

### Câu 14

Tự luận ngắn: Mô hình nhận diện tên người đã học câu "Sally Johnson is an orange farmer". Vì sao embeddings giúp nó xử lý được câu "Robert Lin is a durian cultivator"?

**Đáp án:** Embeddings học từ kho văn bản lớn đặt "durian" gần "orange" và "cultivator" gần "farmer", kể cả khi hai từ mới không có trong tập nhãn. Mô hình thấy ngữ cảnh tương tự câu đã học nên dễ nhận ra "Robert Lin" là tên người.

### Câu 15

Đúng hay sai: Hierarchical softmax dùng cây nhị phân để giảm chi phí tính xác suất một từ từ mức tỉ lệ với kích thước từ vựng xuống mức tỉ lệ với logarit của nó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi từ là một lá của cây, và xác suất của nó chỉ cần các quyết định nhị phân trên đường từ gốc đến lá. Với cây cân bằng, đường đi dài cỡ $\log V$; từ phổ biến có thể đặt gần gốc để rẻ hơn nữa.

## 9. Tóm tắt kiến thức

- One-hot chỉ định danh từ; embeddings dày và ít chiều hơn, cho phép tổng quát hóa giữa các từ gần nghĩa.
- Ma trận $E$ cỡ $d \times V$ chứa vector của cả từ vựng; $e_i = E\,o_i$ là một cột của nó.
- Loại suy được giải bằng cách tìm từ gần nhất với $e_{king} - e_{man} + e_{woman}$, thường đo bằng cosine.
- Skip-gram đoán từ lân cận, CBOW đoán từ ở giữa; negative sampling và hierarchical softmax giảm chi phí tính toán.
- GloVe học từ số đếm đồng xuất hiện với hàm trọng số, để từ quá phổ biến không lấn át từ hiếm.
- Trung bình embeddings là cách phân loại cảm xúc đơn giản; RNN giữ được trật tự từ và phủ định.
- Embeddings mang theo thiên lệch của văn bản; cách giảm gồm xác định hướng, trung hòa và cân bằng.

## 10. Bài học tiếp theo

Bạn đã biết cách biểu diễn từng từ. Bước tiếp theo là dùng các biểu diễn đó để biến cả một chuỗi đầu vào thành một chuỗi đầu ra, ví dụ dịch một câu: [Mô hình sequence to sequence](../03-seq2seq-va-attention/01-mo-hinh-sequence-to-sequence.md).
