---
id: "dl5--12"
title: "BLEU và cơ chế attention"
description: "Sau bài này bạn tính được điểm BLEU cho một bản dịch ngắn và giải thích được cách attention chọn phần cần nhìn trong câu đầu vào."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "seq2seq", "attention", "bleu", "machine-translation"]
objectives:
  - "Tính độ chính xác đã điều chỉnh, hình phạt độ dài và điểm BLEU của một câu ngắn"
  - "Giải thích vì sao mô hình encoder-decoder gặp khó với câu dài và attention khắc phục thế nào"
  - "Vận dụng công thức softmax để tính trọng số attention và vector ngữ cảnh"
  - "Liệt kê các ứng dụng và giới hạn của BLEU và attention"
prerequisites:
  - "Bài trước: Beam search và phân tích lỗi"
assessment: true
---

# BLEU và cơ chế attention

> [!SUMMARY] Tóm tắt nhanh
> BLEU chấm bản dịch máy bằng cách đối chiếu với bản dịch của con người. Attention giúp bộ giải mã nhìn đúng phần của câu đầu vào ở mỗi bước, nhờ đó dịch câu dài tốt hơn.

## 1. Tổng quan

Một câu tiếng Pháp có thể được dịch sang tiếng Anh theo nhiều cách đều đúng. Vì vậy ta cần một thước đo tự động chấp nhận điều đó, và **BLEU** là thước đo được dùng rộng rãi. Phần thứ hai của bài xử lý một điểm yếu của mô hình encoder-decoder: chất lượng giảm khi câu dài. Cách khắc phục là **attention** (cơ chế chú ý), nền tảng cho phần Transformer ở module sau.

## 2. Mục tiêu học tập

- [ ] Tính độ chính xác đã điều chỉnh, hình phạt độ dài và điểm BLEU của một câu ngắn.
- [ ] Giải thích vì sao encoder-decoder gặp khó với câu dài và attention khắc phục thế nào.
- [ ] Vận dụng softmax để tính trọng số attention và vector ngữ cảnh.
- [ ] Liệt kê ứng dụng và giới hạn của BLEU và attention.

## 3. Kiến thức cần chuẩn bị

Nên học trước bài [Beam search và phân tích lỗi](./02-beam-search-va-phan-tich-loi.md).

Hai ý cần nhớ:

- Mô hình dịch máy gồm **encoder** (bộ mã hóa) đọc câu nguồn và **decoder** (bộ giải mã) sinh câu đích từng từ một.
- **Softmax** biến một dãy số bất kỳ thành các số dương có tổng bằng 1.

## 4. Thử đoán trước

1. Một bản dịch chỉ gồm toàn từ "the" có nên được điểm cao không, nếu từ "the" có trong bản dịch mẫu?
2. Một hệ thống chỉ dịch hai từ mà cả hai đều đúng thì nên chấm thế nào?
3. Khi dịch một câu 50 từ, bạn có đọc hết, học thuộc rồi mới viết bản dịch không?

## 5. Kiến thức cốt lõi

### 5.1. BLEU là gì

BLEU là viết tắt của **Bilingual Evaluation Understudy**, do Kishore Papineni, Salim Roukos, Todd Ward và Wei-Jing Zhu phát triển. Nó so bản dịch máy với một hoặc nhiều **reference** (bản dịch tham khảo do con người viết). Nhờ vậy không cần người chấm từng câu, dù vẫn cần người viết sẵn bản tham khảo.

Với câu tiếng Pháp "Le chat est sur le tapis.", hai bản tham khảo có thể là:

- Tham khảo 1: "The cat is on the mat."
- Tham khảo 2: "There is a cat on the mat."

BLEU đo xem bản dịch máy giống các câu tham khảo này đến mức nào. Điểm nằm trong khoảng 0 đến 1, càng cao càng giống. Khi tính, ta bỏ dấu câu và không phân biệt chữ hoa trong các ví dụ của bài.

### 5.2. Độ chính xác đã điều chỉnh

**Precision** (độ chính xác) thông thường là tỉ lệ từ trong bản dịch máy có xuất hiện trong bản tham khảo. Cách này dễ bị đánh lừa. Bản dịch "the the the the the" vô nghĩa, nhưng cả 5 từ đều có trong tham khảo, nên precision là $5/5$.

**Modified precision** (độ chính xác đã điều chỉnh) giới hạn số lần một từ được tính điểm. Mức trần là số lần nhiều nhất từ đó xuất hiện trong một bản tham khảo. Ở đây "the" xuất hiện 2 lần trong tham khảo 1 và 1 lần trong tham khảo 2, nên trần là 2. Điểm còn $2/5$. Nếu bản dịch có 10 từ "the" thì vẫn chỉ tính 2, tức $2/10$.

### 5.3. Đánh giá theo n-gram

Xét từng từ riêng lẻ thì không kiểm tra được thứ tự. BLEU vì thế xét thêm các **n-gram** (cụm n từ liên tiếp):

| Loại | Kích thước cụm | Ví dụ từ câu "the cat is on the mat" | Ký hiệu độ chính xác |
|---|---|---|---|
| Unigram | 1 từ | "cat" | $P_1$ |
| Bigram | 2 từ | "the cat" | $P_2$ |
| Trigram | 3 từ | "the cat is" | $P_3$ |
| 4-gram | 4 từ | "the cat is on" | $P_4$ |

Mỗi $P_n$ là độ chính xác đã điều chỉnh tính trên các n-gram: cộng số lần khớp sau khi áp trần, rồi chia cho tổng số n-gram của bản dịch máy. $P_1$ phản ánh việc chọn đúng từ. Các $P_n$ lớn hơn phản ánh trật tự từ và độ trôi chảy.

### 5.4. Hình phạt độ dài và công thức BLEU

Bản dịch rất ngắn dễ đạt precision cao. Ví dụ bản dịch chỉ có "the cat" khớp hoàn toàn cả unigram lẫn bigram. **Brevity Penalty** (BP, hình phạt độ dài) trừ điểm trường hợp này. Gọi $c$ là độ dài bản dịch máy và $r$ là độ dài bản tham khảo gần $c$ nhất:

$$BP = \begin{cases} 1 & \text{nếu } c \ge r \\ \exp\left(1 - \dfrac{r}{c}\right) & \text{nếu } c < r \end{cases}$$

Công thức BLEU gộp bốn mức n-gram:

$$\text{BLEU} = BP \times \exp\left(\sum_{n=1}^{4} w_n \log P_n\right)$$

Trọng số $w_n$ thường chia đều, $w_n = 1/4$. Khi đó phần $\exp$ chính là trung bình nhân của $P_1, P_2, P_3, P_4$.

### 5.5. Điểm nghẽn của encoder-decoder

Trong kiến trúc encoder-decoder dùng hai **RNN**, encoder đọc toàn bộ câu nguồn và nén vào một biểu diễn ẩn có kích thước cố định. Decoder chỉ dựa vào biểu diễn đó để sinh câu đích. Câu ngắn thì ổn. Câu dài thì một vector khó giữ đủ thông tin. Theo tài liệu khóa học, hiệu suất giảm khi câu vượt quá khoảng 30–40 từ.

Người dịch thường không làm như vậy. Họ đọc một đoạn, dịch vài từ, rồi đọc tiếp. **Attention model** (mô hình chú ý), do Dzmitry Bahdanau, Kyunghyun Cho và Yoshua Bengio đề xuất, mô phỏng cách làm này.

| Tiêu chí | Encoder-decoder cơ bản | Có attention |
|---|---|---|
| Thông tin decoder nhận | Một biểu diễn cố định của cả câu | Vector ngữ cảnh mới ở mỗi bước |
| Câu dài | Chất lượng giảm rõ | Giữ chất lượng tốt hơn |
| Chi phí ghép nguồn với đích | Thấp hơn | Tỉ lệ với $T_x \times T_y$ |
| Quan sát mô hình nhìn vào đâu | Khó | Vẽ được biểu đồ trọng số |

### 5.6. Cách attention hoạt động

```mermaid
flowchart LR
    X["Câu nguồn"] --> E["RNN hai chiều tạo đặc trưng a"]
    E --> S["Mạng nhỏ chấm điểm e"]
    H["Trạng thái decoder bước trước"] --> S
    S --> W["Softmax ra trọng số alpha"]
    W --> C["Ngữ cảnh c là tổng có trọng số"]
    E --> C
    C --> D["RNN decoder"]
    D --> Y["Từ đầu ra"]
```

**Bước 1, trích đặc trưng.** Một **bidirectional RNN** (RNN hai chiều) đọc câu nguồn, có thể dùng GRU hoặc LSTM; LSTM hai chiều phổ biến trong thực tế. Chiều xuôi đọc từ trái sang phải, chiều ngược đọc từ phải sang trái. Ghép hai trạng thái lại được đặc trưng $a^{\langle t' \rangle}$ của từ thứ $t'$. Đặc trưng này chứa thông tin của từ đó và các từ xung quanh.

**Bước 2, sinh bản dịch.** Một RNN một chiều khác tạo từng từ $y^{\langle t \rangle}$. Đầu vào của nó là một **context vector** (vector ngữ cảnh) $c^{\langle t \rangle}$, cùng với từ đã sinh ở bước trước.

**Attention weights** (trọng số chú ý) $\alpha^{\langle t, t' \rangle}$ cho biết khi tạo từ đầu ra thứ $t$ thì chú ý đến từ đầu vào thứ $t'$ bao nhiêu. Chẳng hạn:

- $\alpha^{\langle 1,1 \rangle}$: tạo từ đầu ra thứ nhất, chú ý vào từ đầu vào thứ nhất.
- $\alpha^{\langle 1,2 \rangle}$: tạo từ đầu ra thứ nhất, chú ý vào từ đầu vào thứ hai.
- $\alpha^{\langle 2,1 \rangle}$: tạo từ đầu ra thứ hai, chú ý vào từ đầu vào thứ nhất.

Chúng thỏa hai điều kiện, với mỗi bước $t$:

$$\alpha^{\langle t,t' \rangle} \ge 0, \qquad \sum_{t'} \alpha^{\langle t,t' \rangle} = 1$$

Vector ngữ cảnh là tổng có trọng số của các đặc trưng:

$$c^{\langle t \rangle} = \sum_{t'} \alpha^{\langle t,t' \rangle} a^{\langle t' \rangle}$$

## 6. Giải thích chi tiết

### 6.1. Trọng số được tính ra sao

Không ai viết tay quy tắc "từ này ứng với từ kia". Một mạng nơ-ron nhỏ chấm điểm $e^{\langle t,t' \rangle}$ từ hai đầu vào: trạng thái ẩn của decoder ở bước trước $s^{\langle t-1 \rangle}$ và đặc trưng $a^{\langle t' \rangle}$. Sau đó softmax chuẩn hóa theo $t'$:

$$\alpha^{\langle t,t' \rangle} = \frac{\exp\left(e^{\langle t,t' \rangle}\right)}{\sum_{k=1}^{T_x} \exp\left(e^{\langle t,k \rangle}\right)}$$

Cần $s^{\langle t-1 \rangle}$ vì phần nên nhìn phụ thuộc vào việc đã dịch đến đâu. Mạng nhỏ được học cùng toàn bộ mô hình bằng **backpropagation** (lan truyền ngược) và **gradient descent**.

Ví dụ minh họa (tính tay): câu nguồn có 3 từ, điểm số là $e = (2, 1, 0)$. Lấy mũ được khoảng $(7{,}389;\ 2{,}718;\ 1)$, tổng là $11{,}107$. Vậy $\alpha \approx (0{,}665;\ 0{,}245;\ 0{,}090)$. Giả sử đặc trưng là $(1, 0)$, $(0, 1)$ và $(1, 1)$ thì $c \approx (0{,}755;\ 0{,}335)$. Ngữ cảnh này nghiêng về từ thứ nhất nhưng không bỏ hẳn hai từ còn lại.

### 6.2. Diễn biến qua từng bước

Ví dụ minh họa: dịch "Jane visite l'Afrique en septembre" thành "Jane visits Africa in September".

1. Tạo "Jane": mạng tính trọng số trên đặc trưng của mọi từ nguồn, kỳ vọng tập trung vào "Jane".
2. Tạo "visits": decoder cập nhật trạng thái ẩn, tính lại toàn bộ trọng số, kỳ vọng chuyển sang "visite".
3. Lặp lại cho đến khi sinh ký hiệu kết thúc câu.

Mô hình không phải ghi nhớ cả câu trong một vector. Nó quay lại câu nguồn mỗi khi cần và tự xác định từ nào quan trọng nhất ở bước đó.

> [!TIP] Đọc biểu đồ attention
> Xếp từ nguồn theo một trục, từ đích theo trục kia, tô đậm ô theo giá trị trọng số. Ô đậm thường rơi vào cặp từ liên quan chặt với nhau. Nếu mô hình dịch sai và ô đậm nằm lệch chỗ, bạn có manh mối để kiểm tra dữ liệu và điều chỉnh mô hình.

### 6.3. Giới hạn của attention

Với mỗi trong $T_y$ từ đầu ra, mô hình phải chấm điểm $T_x$ từ đầu vào. Số phép chấm điểm là $T_x \times T_y$, nên chi phí tăng theo bậc hai khi hai câu cùng dài ra, và có thể chậm với câu quá dài.

Attention cũng có thể lệch: nếu dữ liệu huấn luyện kém, mô hình có thể không tập trung vào đúng từ quan trọng.

> [!WARNING] Trọng số không bảo đảm đúng
> Trọng số cao chỉ cho biết vector ngữ cảnh lấy nhiều thông tin từ vị trí đó. Nó không chứng minh bản dịch đúng, và không phải lời giải thích đầy đủ cho quyết định của mô hình.

### 6.4. Attention ngoài dịch máy

- **Dịch máy**: theo tài liệu khóa học, các hệ thống như Google Translate và DeepL có áp dụng attention.
- **Mô tả ảnh**: tập trung vào vùng ảnh liên quan đến từ đang viết.
- **Nhận dạng tiếng nói**: tập trung vào đoạn âm thanh quan trọng.
- **Chuỗi thời gian**: tập trung vào các thời điểm đáng chú ý.

Ý tưởng này đã tác động lớn đến học sâu vì nó dùng được cho nhiều bài toán cần chọn lọc thông tin.

### 6.5. Khi nào dùng BLEU

BLEU hợp với bài toán có nhiều đầu ra cùng chấp nhận được: **machine translation** (dịch máy), **image captioning** (mô tả ảnh) và **text generation** (sinh văn bản). Nó ít phù hợp với **speech recognition** (nhận dạng tiếng nói), vì ở đó thường chỉ có một bản chép lời đúng. Người ta thường đo bằng tỉ lệ lỗi từ (WER).

BLEU cho một con số duy nhất để so hai phiên bản mô hình nhanh chóng. Điều đó đã giúp đẩy nhanh nghiên cứu dịch máy và sinh văn bản.

> [!NOTE] Giới hạn của BLEU
> BLEU chỉ đếm khớp bề mặt. Một câu dùng từ đồng nghĩa vẫn có thể bị điểm thấp. BLEU được thiết kế để chấm cả một tập câu; với một câu lẻ, chỉ cần một $P_n = 0$ là điểm về 0, trừ khi dùng kỹ thuật làm trơn.

## 7. Ví dụ minh họa

Chấm bản dịch máy "The cat the cat on the mat." với hai bản tham khảo ở mục 5.1.

**Bước 1: unigram.** Bản dịch có 7 từ: "the" 3 lần, "cat" 2 lần, "on" và "mat" mỗi từ 1 lần. Trần lần lượt là 2, 1, 1, 1. Vậy $P_1 = 5/7$. Lý do áp trần: từ lặp thừa không được tính điểm.

**Bước 2: bigram.** Có 6 bigram.

| Bigram | Số lần trong bản máy | Số lần được tính |
|---|---|---|
| the cat | 2 | 1 |
| cat the | 1 | 0 |
| cat on | 1 | 1 |
| on the | 1 | 1 |
| the mat | 1 | 1 |

Vậy $P_2 = 4/6$. Cụm "cat the" không có trong tham khảo nào, cho thấy trật tự từ bị lỗi.

**Bước 3: trigram và 4-gram.** Trong 5 trigram, chỉ "cat on the" và "on the mat" khớp, nên $P_3 = 2/5$. Trong 4 cụm 4-gram, chỉ "cat on the mat" khớp, nên $P_4 = 1/4$.

**Bước 4: hình phạt độ dài.** $c = 7$. Hai bản tham khảo dài 6 và 8 từ, cách đều 7; theo quy ước phổ biến ta lấy bản ngắn hơn, $r = 6$. Vì $c \ge r$ nên $BP = 1$.

**Bước 5: gộp lại (tính tay).**

$$\text{BLEU} = 1 \times \left(\frac{5}{7} \cdot \frac{4}{6} \cdot \frac{2}{5} \cdot \frac{1}{4}\right)^{1/4} = \left(\frac{1}{21}\right)^{1/4} \approx 0{,}467$$

Đoạn mã sau tính $P_n$ để bạn kiểm tra lại các phân số:

```python
from collections import Counter

def ngrams(words, n):
    return Counter(tuple(words[i:i + n]) for i in range(len(words) - n + 1))

def modified_precision(candidate, references, n):
    cand = ngrams(candidate, n)
    max_ref = Counter()
    for ref in references:
        max_ref |= ngrams(ref, n)  # giữ số đếm lớn nhất
    matched = sum(min(count, max_ref[g]) for g, count in cand.items())
    return matched, sum(cand.values())

candidate = "the cat the cat on the mat".split()
references = [
    "the cat is on the mat".split(),
    "there is a cat on the mat".split(),
]
for n in range(1, 5):
    print(n, modified_precision(candidate, references, n))
```

## 8. Thực hành

Bản dịch máy là "the cat on the mat". Chỉ có một bản tham khảo: "the cat is on the mat". Dùng BLEU rút gọn với hai mức n-gram, $w_1 = w_2 = 1/2$.

- [ ] Tính $P_1$.
- [ ] Liệt kê các bigram và tính $P_2$.
- [ ] Tính $BP$.
- [ ] Tính điểm BLEU rút gọn và nói điều gì làm điểm giảm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Bản máy có 5 từ, "the" xuất hiện 2 lần và trần cũng là 2. Mọi từ đều khớp, $P_1 = 5/5 = 1$.
- Bốn bigram là "the cat", "cat on", "on the", "the mat". Bản tham khảo không có "cat on", nên $P_2 = 3/4$.
- $c = 5$, $r = 6$, nên $BP = \exp(1 - 6/5) = \exp(-0{,}2) \approx 0{,}819$.
- $\text{BLEU} = 0{,}819 \times \sqrt{1 \times 0{,}75} \approx 0{,}709$ (tính tay).

Điểm giảm vì hai lý do: thiếu từ "is" làm gãy một bigram, và câu ngắn hơn tham khảo nên bị phạt độ dài.

</details>

## 9. Những lỗi thường gặp

- **Nhầm precision thường với modified precision** — bản đã điều chỉnh áp trần số lần tính theo bản tham khảo, nên lặp từ không tăng được điểm.
- **Nhầm hình phạt độ dài với phạt mọi chênh lệch độ dài** — BP chỉ phạt câu ngắn. Câu dài thừa bị ảnh hưởng qua precision, vì mẫu số lớn lên.
- **Nhầm trọng số attention với trọng số của mạng** — $\alpha$ được tính lại cho từng câu và từng bước sinh từ; tham số của mạng chấm điểm thì cố định sau khi huấn luyện.
- **Nhầm chiều chuẩn hóa của softmax** — tổng bằng 1 theo các vị trí đầu vào $t'$ tại một bước $t$, không phải theo các bước đầu ra.

## 10. Giải thích bằng lời của bạn

1. Vì sao chỉ đếm từ khớp là chưa đủ để chấm một bản dịch?
2. Hình phạt độ dài ngăn kiểu gian lận nào?
3. Vector ngữ cảnh khác gì so với biểu diễn cố định của encoder-decoder cơ bản?
4. Nhìn biểu đồ attention, bạn rút ra được gì và không rút ra được gì?

## 11. Câu hỏi ôn tập

### Câu 1

Bản dịch máy là "the the the the the the the" (7 từ). Bản tham khảo duy nhất là "the cat is on the mat". Độ chính xác unigram đã điều chỉnh là bao nhiêu?

A. $7/7$  
B. $2/7$  
C. $1/7$  
D. $2/6$  

**Đáp án:** B. **Giải thích:** "the" xuất hiện 2 lần trong bản tham khảo nên chỉ được tính 2 trên 7 từ. A là precision chưa áp trần. C coi "the" chỉ được tính một lần. D chia cho độ dài bản tham khảo thay vì độ dài bản máy.

### Câu 2

Bản dịch máy dài 8 từ, bản tham khảo dài 10 từ. Hình phạt độ dài BP xấp xỉ bao nhiêu?

A. $1{,}00$ vì không phạt  
B. $0{,}80$ theo tỉ số $8/10$  
C. $0{,}78$ theo $\exp(-0{,}25)$  
D. $0{,}82$ theo $\exp(-0{,}2)$  

**Đáp án:** C. **Giải thích:** bản máy ngắn hơn nên $BP = \exp(1 - 10/8) = \exp(-0{,}25) \approx 0{,}78$. A sai vì câu ngắn hơn phải bị phạt. B dùng tỉ số thay cho công thức mũ. D đảo tỉ số thành $1 - 8/10$.

### Câu 3

Vì sao BLEU thường không phải thước đo phù hợp cho nhận dạng tiếng nói?

A. Vì BLEU không xử lý được chuỗi từ dài hơn bốn từ trong một câu  
B. Vì BLEU bắt buộc phải có ít nhất hai bản tham khảo cho mỗi câu  
C. Vì BLEU chỉ so từng từ đơn lẻ và hoàn toàn bỏ qua thứ tự từ  
D. Vì mỗi đoạn âm thanh thường chỉ có một bản chép lời đúng  

**Đáp án:** D. **Giải thích:** BLEU được thiết kế cho bài toán có nhiều đáp án tốt; khi chỉ có một đáp án đúng, tỉ lệ lỗi từ phù hợp hơn. A sai vì câu dài vẫn chấm được bằng các n-gram. B sai vì một bản tham khảo là đủ. C sai vì n-gram có xét thứ tự.

### Câu 4

Những phát biểu nào đúng về trọng số attention tại một bước sinh từ? (chọn nhiều)

A. Mọi trọng số đều không âm  
B. Chỉ đúng một trọng số khác 0, các trọng số còn lại bằng 0  
C. Tổng trọng số trên các vị trí đầu vào bằng 1  
D. Cùng một bộ trọng số được dùng lại cho mọi từ đầu ra  

**Đáp án:** A, C. **Giải thích:** softmax cho các số dương có tổng bằng 1. B sai vì attention này phân bổ mềm trên nhiều vị trí. D sai vì trọng số được tính lại ở mỗi bước.

### Câu 5

Đúng hay sai: Mô hình attention vẫn yêu cầu encoder nén toàn bộ câu nguồn vào đúng một vector cố định, là nguồn thông tin duy nhất về câu nguồn cho decoder.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** attention giữ đặc trưng của từng từ nguồn và tạo một vector ngữ cảnh mới ở mỗi bước sinh từ.

### Câu 6

Trong attention kiểu Bahdanau, mạng nhỏ tính điểm $e^{\langle t,t' \rangle}$ dùng hai đầu vào nào?

A. $s^{\langle t-1 \rangle}$ và $a^{\langle t' \rangle}$  
B. Bản dịch tham khảo và điểm BLEU của bước trước  
C. Đặc trưng của hai từ nguồn liền kề nhau trong câu  
D. Từ đầu ra cần dự đoán ở bước $t$ và độ dài câu nguồn  

**Đáp án:** A. **Giải thích:** điểm số phụ thuộc trạng thái decoder ngay trước đó và đặc trưng của từ nguồn đang xét. B sai vì BLEU chỉ dùng để đánh giá. C bỏ qua trạng thái decoder. D sai vì từ cần dự đoán chưa được biết.

### Câu 7

Câu nguồn có 20 từ, câu đích có 30 từ. Mô hình attention cần tính bao nhiêu điểm $e^{\langle t,t' \rangle}$?

A. 50  
B. 400  
C. 900  
D. 600  

**Đáp án:** D. **Giải thích:** mỗi từ đích cần chấm mọi từ nguồn, nên có $30 \times 20 = 600$ điểm. A là phép cộng, B là $20 \times 20$, C là $30 \times 30$.

### Câu 8

Câu tự luận: Giả sử công ty An Phát có một mô hình encoder-decoder dịch tốt câu ngắn nhưng kém hẳn ở câu dài. Nguyên nhân có khả năng là gì và nên cải tiến thế nào?

**Đáp án:** Nguyên nhân có khả năng là encoder phải nén cả câu dài vào một biểu diễn cố định nên mất thông tin; công ty nên thêm cơ chế attention để decoder lấy ngữ cảnh từ các phần liên quan của câu nguồn ở mỗi bước, rồi kiểm tra lại điểm BLEU riêng trên nhóm câu dài.

## 12. Tóm tắt kiến thức

- BLEU chấm bản dịch máy bằng độ chính xác đã điều chỉnh của các n-gram, nhân với hình phạt độ dài.
- Áp trần số lần khớp chặn việc lặp từ; hình phạt độ dài chặn việc dịch quá ngắn.
- BLEU hợp với dịch máy, mô tả ảnh, sinh văn bản; ít hợp với nhận dạng tiếng nói.
- Encoder-decoder cơ bản gặp nghẽn ở câu dài vì chỉ có một biểu diễn cố định.
- Attention tính trọng số bằng mạng nhỏ và softmax, rồi lấy tổng có trọng số làm vector ngữ cảnh.
- Cái giá là chi phí tỉ lệ với $T_x \times T_y$, và trọng số có thể lệch nếu dữ liệu huấn luyện kém.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Nên đọc thêm: bài báo "BLEU: a Method for Automatic Evaluation of Machine Translation"; bài báo "Neural Machine Translation by Jointly Learning to Align and Translate"; khái niệm Word Error Rate và kỹ thuật làm trơn BLEU.

## 14. Bài học tiếp theo

Tiếp theo là [Nhận dạng tiếng nói và phát hiện từ khóa](./04-nhan-dang-tieng-noi-va-phat-hien-tu-khoa.md). Bài này đưa mô hình chuỗi sang dữ liệu âm thanh, nơi đầu vào thường dài hơn đầu ra rất nhiều.
