---
id: "dl5--11"
title: "Beam search và phân tích lỗi"
description: "Sau bài này bạn chạy được beam search bằng tay, áp dụng chuẩn hóa độ dài và xác định một lỗi dịch đến từ thuật toán tìm kiếm hay từ mô hình."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "beam-search", "seq2seq", "error-analysis"]
objectives:
  - "Giải thích vì sao greedy search có thể cho ra câu kém và beam search khắc phục bằng cách nào"
  - "Vận dụng beam search với log xác suất và chuẩn hóa độ dài để chấm điểm các câu ứng viên"
  - "So sánh ảnh hưởng của các giá trị beam width đến chất lượng và chi phí tính toán"
  - "Phân loại lỗi dịch thành lỗi của beam search hoặc lỗi của mô hình RNN và đề xuất cách khắc phục"
prerequisites:
  - "Bài trước: Mô hình sequence to sequence"
assessment: true
---

# Beam search và phân tích lỗi

> [!SUMMARY] Tóm tắt nhanh
> Mô hình seq2seq chấm xác suất cho mọi câu đầu ra, nhưng số câu quá lớn để thử hết. Beam search tìm một câu tốt với chi phí chấp nhận được, còn phân tích lỗi cho biết nên sửa thuật toán tìm kiếm hay sửa mô hình.

## 1. Tổng quan

Một mô hình dịch máy gồm encoder đọc câu nguồn và decoder sinh câu đích từng từ một. Ở mỗi bước, decoder chỉ đưa ra phân phối xác suất trên từ vựng, chưa đưa ra câu hoàn chỉnh. Ta cần một thuật toán để ghép các xác suất đó thành câu tốt. Bài này nói về thuật toán phổ biến nhất cho việc đó là beam search, hai cải tiến của nó, và cách tìm thủ phạm khi bản dịch bị sai.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao greedy search có thể cho ra câu kém và beam search khắc phục bằng cách nào.
- [ ] Vận dụng beam search với log xác suất và chuẩn hóa độ dài để chấm điểm các câu ứng viên.
- [ ] So sánh ảnh hưởng của các giá trị beam width đến chất lượng và chi phí tính toán.
- [ ] Phân loại lỗi dịch thành lỗi của beam search hoặc lỗi của mô hình RNN và đề xuất cách khắc phục.

## 3. Kiến thức cần chuẩn bị

Bạn nên học [Mô hình sequence to sequence](./01-mo-hinh-sequence-to-sequence.md) trước. Hai điều cần nhớ:

- Mô hình seq2seq ước lượng $P(y \mid x)$, tức xác suất của câu đầu ra $y$ khi biết câu đầu vào $x$.
- Xác suất của cả câu được tách theo quy tắc chuỗi: mỗi từ phụ thuộc vào câu đầu vào và các từ đã sinh trước nó.

## 4. Thử đoán trước

1. Nếu ở mỗi bước ta luôn chọn từ có xác suất cao nhất, câu thu được có chắc là câu có xác suất cao nhất không?
2. Nhân 100 số, mỗi số đều nhỏ hơn 1, máy tính có thể gặp vấn đề gì?
3. Máy dịch ra một câu sai. Làm sao biết lỗi do mạng nơ-ron hay do cách tìm câu?

## 5. Kiến thức cốt lõi

### 5.1. Greedy search và giới hạn của nó

**Greedy search** (tìm kiếm tham lam) chọn từ đầu tiên có xác suất cao nhất, rồi chọn từ thứ hai có xác suất cao nhất khi đã biết từ đầu, và cứ thế đến hết câu.

Vấn đề là ta muốn tối ưu cả câu, không phải từng từ riêng lẻ. Một từ có xác suất cao ở bước hiện tại có thể dẫn cả câu đi sai hướng, vì greedy search không quay lại.

Ví dụ với câu tiếng Pháp "Jane visite l'Afrique en septembre":

- Bản dịch tốt: "Jane is visiting Africa in September."
- Bản greedy search có thể sinh ra: "Jane is going to be visiting Africa in September."

Câu thứ hai dài dòng và kém tự nhiên. Lý do có thể là sau "Jane is", từ "going" rất phổ biến trong tiếng Anh nên có xác suất nhỉnh hơn "visiting".

Thử hết mọi câu cũng không được. Với từ điển 10.000 từ và câu dài 10 từ, số câu có thể có là $10000^{10}$. Ta cần một cách tìm xấp xỉ.

### 5.2. Ý tưởng của beam search

**Beam search** (tìm kiếm chùm) là một thuật toán tìm kiếm xấp xỉ theo kiểu **heuristic** (kinh nghiệm). Thay vì giữ một câu dở dang, nó giữ $B$ câu tốt nhất ở mỗi bước. Số $B$ gọi là **beam width** (độ rộng chùm).

Mục tiêu là tìm câu có $P(y \mid x)$ cao mà không phải xét mọi câu. Vì chỉ giữ số lượng giới hạn, beam search không bảo đảm tìm được câu cao nhất.

| Tiêu chí | Greedy search | Beam search |
|---|---|---|
| Số câu dở dang được giữ | 1 | $B$, ví dụ 3, 5 hoặc 10 |
| Ưu điểm | Tính nhanh | Thường tìm được câu có xác suất cao hơn |
| Nhược điểm | Dễ sai do không xét nhiều khả năng | Tốn bộ nhớ và tính toán hơn |

Khi $B = 1$, beam search trở thành greedy search.

Beam search được dùng nhiều trong **machine translation** (dịch máy), **speech recognition** (nhận dạng tiếng nói, tìm văn bản khớp nhất với đoạn âm thanh), chatbot và các mô hình sinh văn bản khác.

### 5.3. Ba bước đầu với B = 3

Đầu vào là câu "Jane visite l'Afrique en septembre", từ vựng có 10.000 từ, $B = 3$. Các từ được giữ dưới đây là giả định để minh họa.

**Bước 1.** Decoder tính $P(y^{<1>} \mid x)$ cho cả 10.000 từ. Greedy search chỉ lấy một từ. Beam search giữ ba từ cao nhất, chẳng hạn "in", "Jane", "September".

**Bước 2.** Với mỗi từ đã giữ, đưa nó vào decoder để tính xác suất từ thứ hai. Điểm của một cặp là:

$$P(y^{<1>}, y^{<2>} \mid x) = P(y^{<1>} \mid x) \times P(y^{<2>} \mid x, y^{<1>})$$

Có $3 \times 10000 = 30000$ cặp được xét, và chỉ ba cặp cao nhất được giữ. Giả sử đó là "in September", "Jane is", "Jane visits". Lúc này không còn cặp nào bắt đầu bằng "September", nên từ này bị loại khỏi vị trí đầu câu.

**Bước 3.** Mở rộng ba cặp trên. "in September" có thể đi với "a", "visit", "Zulu"; "Jane is" với "a", "visiting"; "Jane visits" với "Africa", "Europe". Điểm được nhân tiếp:

$$P(y^{<1>}, y^{<2>}, y^{<3>} \mid x) = P(y^{<1>}, y^{<2>} \mid x) \times P(y^{<3>} \mid x, y^{<1>}, y^{<2>})$$

Ba chuỗi tốt nhất, giả sử, là "in September a", "Jane is visiting", "Jane visits Africa".

Quá trình lặp lại cho các từ sau. Khi một câu sinh ra ký hiệu **EOS** (End of Sentence, kết thúc câu), câu đó đã hoàn chỉnh và không được mở rộng nữa. Các câu khác có thể tiếp tục đến khi đủ số câu hoàn chỉnh mong muốn hoặc chạm độ dài tối đa. Kết quả mong đợi ở đây là "Jane visits Africa in September."

### 5.4. Dùng log xác suất

Mỗi xác suất đều không lớn hơn 1. Nhân nhiều số như vậy cho ra số cực nhỏ, có thể nhỏ đến mức máy tính không lưu chính xác được. Đó là **numerical underflow** (tràn số dưới).

Cách xử lý là lấy logarit, biến tích thành tổng:

$$\log P(y^{<1>}, \dots, y^{<T_y>} \mid x) = \sum_{t=1}^{T_y} \log P(y^{<t>} \mid x, y^{<1>}, \dots, y^{<t-1>})$$

Hàm log đơn điệu tăng, nên câu nào có xác suất lớn nhất thì cũng có tổng log lớn nhất. Kết quả tối ưu không đổi, còn phép tính ổn định hơn và ít lỗi làm tròn hơn.

### 5.5. Chuẩn hóa độ dài

Mỗi từ thêm vào đóng góp một số hạng log không dương. Câu càng dài, tổng thường càng âm. Vì vậy beam search có xu hướng chọn câu ngắn hơn mức cần thiết, làm bản dịch thiếu ý. Lấy log không sửa được điều này.

**Length normalization** (chuẩn hóa độ dài) chia tổng cho một hàm của số từ $T_y$:

$$\text{score}(y) = \frac{1}{T_y^{\alpha}} \sum_{t=1}^{T_y} \log P(y^{<t>} \mid x, y^{<1>}, \dots, y^{<t-1>})$$

| Giá trị $\alpha$ | Ý nghĩa |
|---|---|
| $\alpha = 0$ | Không chuẩn hóa, vì $T_y^0 = 1$ |
| $0 < \alpha < 1$ | Mức trung gian, thường dùng khoảng 0,7 |
| $\alpha = 1$ | Chia hẳn cho độ dài, tức lấy trung bình log mỗi từ |

$\alpha$ là một **hyperparameter** (siêu tham số), bạn chỉnh nó trên tập phát triển.

Quy trình đầy đủ: chạy beam search với $B$ đã chọn, thu các câu hoàn chỉnh ở nhiều độ dài (1 từ, 2 từ, 3 từ và dài hơn), tính điểm chuẩn hóa cho từng câu, rồi chọn câu điểm cao nhất.

## 6. Giải thích chi tiết

### 6.1. Chọn beam width

$B$ lớn thì nhiều khả năng được giữ hơn, nhưng mỗi bước phải tính và lưu nhiều hơn. Theo tài liệu khóa học, có thể hình dung như sau:

| Beam width | Ưu điểm | Nhược điểm |
|---|---|---|
| Nhỏ, từ 1 đến 3 | Nhanh, tốn ít bộ nhớ | Dễ bỏ lỡ câu tốt hơn |
| Trung bình, từ 10 đến 100 | Cân bằng tốc độ và chất lượng | Tốn tài nguyên hơn |
| Lớn, từ 1000 đến 3000 | Tìm kiếm kỹ hơn | Rất chậm, cải thiện thêm không nhiều |

Cũng theo tài liệu khóa học, $B$ khoảng 10 là hợp lý cho hệ thống dịch thực tế, 100 dùng khi yêu cầu chất lượng cao, còn trên 1000 chủ yếu gặp trong nghiên cứu. Đây là mốc tham khảo. Giá trị phù hợp phụ thuộc ứng dụng, dữ liệu, độ trễ cho phép và phần cứng.

> [!TIP] Mẹo chọn B
> Bắt đầu với B nhỏ rồi tăng dần trên tập phát triển. Dừng khi chất lượng gần như không tăng nữa mà thời gian chạy vẫn tăng.

### 6.2. Khi bản dịch sai, lỗi nằm ở đâu

Hệ thống dịch có hai thành phần tách biệt:

- **Mô hình RNN** (encoder và decoder) tính $P(y \mid x)$, tức là chấm điểm câu.
- **Beam search** đi tìm câu có điểm cao, với giới hạn $B$.

Xét câu "Jane visite l'Afrique en septembre":

- Bản dịch của người, ký hiệu $y^*$: "Jane visits Africa in September."
- Bản của hệ thống, ký hiệu $\hat{y}$: "Jane visited Africa last September."

Câu $\hat{y}$ làm đổi nghĩa. Để tìm thủ phạm, đưa cả hai câu qua mô hình để tính $P(y^* \mid x)$ và $P(\hat{y} \mid x)$, rồi so sánh.

```mermaid
flowchart TD
    A["Một câu dịch sai trên tập phát triển"] --> B["Tính điểm mô hình cho câu của người và câu của máy"]
    B --> C{"Câu của người có điểm cao hơn"}
    C -->|"Đúng"| D["Lỗi do beam search"]
    C -->|"Sai"| E["Lỗi do mô hình RNN"]
```

- **Trường hợp 1:** $P(y^* \mid x) > P(\hat{y} \mid x)$. Mô hình đã chấm câu đúng cao hơn, nhưng beam search không tìm ra nó. Lỗi thuộc về beam search.
- **Trường hợp 2:** $P(y^* \mid x) \le P(\hat{y} \mid x)$. Mô hình chấm câu sai ngang hoặc cao hơn câu đúng. Lỗi thuộc về mô hình RNN.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu so sánh trực tiếp hai xác suất. Nếu hệ thống có chuẩn hóa độ dài, bạn phải so sánh hai điểm đã chuẩn hóa, vì đó mới là thứ beam search đang tối đa hóa. So xác suất thô có thể kết luận sai khi hai câu dài khác nhau.

### 6.3. Tổng hợp lỗi và hành động

Một câu chưa nói lên gì nhiều. Hãy duyệt tập phát triển, lấy các câu dịch sai, ghi "B" nếu lỗi do beam search và "R" nếu lỗi do RNN. Sau đó tính phần trăm mỗi loại.

| Loại lỗi chiếm đa số | Hướng khắc phục |
|---|---|
| B, do beam search | Tăng beam width, cải thiện thuật toán tìm kiếm |
| R, do mô hình RNN | Thêm regularization để giảm overfitting, thu thập thêm dữ liệu, thử kiến trúc khác |

> [!WARNING] Đừng vội tăng B
> Nếu phần lớn lỗi là loại R, tăng B chỉ làm hệ thống chậm hơn. Mô hình đang chấm điểm sai, nên tìm kiếm kỹ đến đâu cũng khó ra câu đúng.

## 7. Ví dụ minh họa

Ví dụ minh họa: một mô hình nhỏ có các xác suất giả định như bảng dưới. Ta chạy với $B = 2$. Các số được tính tay, log dùng cơ số $e$.

| Phần đã sinh | Xác suất của từ tiếp theo |
|---|---|
| (chưa có gì) | Jane 0,6; In 0,4 |
| Jane | is 0,4; visits 0,35; từ khác thấp hơn |
| In | September 0,9; từ khác thấp hơn |
| Jane is | visiting 0,5; going 0,45 |
| In September | Jane 0,6; từ khác thấp hơn |

**Bước 1.** Giữ cả "Jane" (0,6) và "In" (0,4). Greedy search chỉ giữ "Jane".

**Bước 2.** Nhân xác suất:

- "In September": $0{,}4 \times 0{,}9 = 0{,}36$, log khoảng $-1{,}022$.
- "Jane is": $0{,}6 \times 0{,}4 = 0{,}24$, log khoảng $-1{,}427$.
- "Jane visits": $0{,}6 \times 0{,}35 = 0{,}21$, log khoảng $-1{,}561$.

Giữ hai chuỗi đầu. "In September" vươn lên dẫn đầu dù từ mở đầu của nó kém hơn "Jane".

**Bước 3.**

- "In September Jane": $0{,}36 \times 0{,}6 = 0{,}216$, log khoảng $-1{,}532$.
- "Jane is visiting": $0{,}24 \times 0{,}5 = 0{,}12$, log khoảng $-2{,}120$.

Greedy search đi theo "Jane is visiting" (0,12). Beam search đang có một chuỗi xác suất 0,216, cao hơn. Lý do: nó không bỏ "In" ngay từ bước đầu.

**Chuẩn hóa độ dài.** Giả sử cuối cùng có hai câu hoàn chỉnh: câu ngắn 3 từ có tổng log $-2{,}4$, câu dài 6 từ có tổng log $-3{,}0$.

| $\alpha$ | Điểm câu ngắn | Điểm câu dài | Câu được chọn |
|---|---|---|---|
| 0 | $-2{,}4$ | $-3{,}0$ | Ngắn |
| 0,7 | khoảng $-1{,}11$ | khoảng $-0{,}86$ | Dài |
| 1 | $-0{,}8$ | $-0{,}5$ | Dài |

Điểm càng gần 0 càng tốt. Không chuẩn hóa thì câu ngắn thắng chỉ vì có ít số hạng âm hơn.

Đoạn mã sau cài đặt beam search trên một bảng xác suất nhỏ:

```python
import math

bang = {
    (): {"Jane": 0.6, "In": 0.4},
    ("Jane",): {"is": 0.4, "visits": 0.35, "<EOS>": 0.25},
    ("In",): {"September": 0.9, "<EOS>": 0.1},
}

def beam_search(B, alpha=0.7, max_len=10):
    beam, xong = [((), 0.0)], []
    for _ in range(max_len):
        ung_vien = [
            (cau + (tu,), diem + math.log(p))
            for cau, diem in beam
            for tu, p in bang.get(cau, {"<EOS>": 1.0}).items()
        ]
        ung_vien.sort(key=lambda c: c[1], reverse=True)
        beam = []
        for cau, diem in ung_vien[:B]:
            (xong if cau[-1] == "<EOS>" else beam).append((cau, diem))
        if not beam:
            break
    return max(xong or beam, key=lambda c: c[1] / len(c[0]) ** alpha)

print(beam_search(B=1))
print(beam_search(B=2))
```

Với bảng này, $B = 1$ cho câu "Jane is" (xác suất 0,24), còn $B = 2$ cho câu "In September" (0,36). Đây là bản rút gọn: mỗi câu đã xong làm chùm hẹp đi một chỗ, và độ dài tính cả ký hiệu EOS.

## 8. Thực hành

**Đề bài.** Giả sử bạn phân tích một hệ thống dịch trên tập phát triển.

Phần A: hệ thống không dùng chuẩn hóa độ dài. Năm câu dịch sai có số liệu như sau.

| Câu | $P(y^* \mid x)$ | $P(\hat{y} \mid x)$ |
|---|---|---|
| 1 | $2 \times 10^{-6}$ | $1 \times 10^{-7}$ |
| 2 | $3 \times 10^{-8}$ | $5 \times 10^{-8}$ |
| 3 | $1 \times 10^{-9}$ | $6 \times 10^{-9}$ |
| 4 | $7 \times 10^{-7}$ | $2 \times 10^{-7}$ |
| 5 | $5 \times 10^{-10}$ | $9 \times 10^{-10}$ |

Phần B: một hệ thống khác có chuẩn hóa với $\alpha = 1$. Với một câu sai, $y^*$ dài 7 từ, tổng log là $-4{,}2$; $\hat{y}$ dài 4 từ, tổng log là $-3{,}6$.

- [ ] Gắn nhãn B hoặc R cho từng câu ở phần A.
- [ ] Tính phần trăm lỗi mỗi loại và chọn việc nên ưu tiên.
- [ ] Ở phần B, tính điểm chuẩn hóa của hai câu và kết luận lỗi thuộc về đâu.
- [ ] Giải thích vì sao so tổng log chưa chuẩn hóa ở phần B sẽ dẫn đến kết luận khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phần A.** So hai xác suất của từng câu:

- Câu 1 và câu 4: câu của người có xác suất cao hơn, nhãn B.
- Câu 2, 3 và 5: câu của máy có xác suất cao hơn, nhãn R.

Lỗi do beam search là 2/5, tức 40%. Lỗi do RNN là 3/5, tức 60%. Nên ưu tiên cải thiện mô hình. Vì lỗi B vẫn đáng kể, bạn có thể thử tăng beam width sau đó. Năm câu là mẫu rất nhỏ, chỉ để luyện cách làm; khi làm thật cần xem nhiều câu hơn.

**Phần B.** Điểm của $y^*$ là $-4{,}2 / 7 = -0{,}6$. Điểm của $\hat{y}$ là $-3{,}6 / 4 = -0{,}9$. Câu của người có điểm cao hơn, nên lỗi thuộc về beam search.

Nếu so tổng log thô thì $-3{,}6 > -4{,}2$, và ta sẽ đổ lỗi nhầm cho mô hình. Phải so đúng đại lượng mà hệ thống đang tối đa hóa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm beam search với tìm kiếm chính xác** — beam search chỉ xấp xỉ. Câu có xác suất cao nhất vẫn có thể bị loại từ sớm vì phần đầu của nó không lọt vào top $B$.
- **Nhầm tác dụng của log với chuẩn hóa độ dài** — log chống tràn số dưới và không đổi thứ hạng. Chia cho $T_y^{\alpha}$ mới giảm thiên vị câu ngắn và có thể đổi thứ hạng.
- **Nhầm B từ mỗi nhánh với B chuỗi của cả chùm** — ở mỗi bước ta gộp mọi phần mở rộng lại rồi lấy $B$ chuỗi tốt nhất. Có nhánh được giữ nhiều chuỗi, có nhánh bị bỏ hẳn.
- **Nhầm lỗi mô hình với lỗi tìm kiếm** — đừng đoán bằng cách đọc câu dịch. Hãy so điểm mô hình chấm cho $y^*$ và $\hat{y}$.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời ngắn vào ghi chú cá nhân:

1. Vì sao chọn từ tốt nhất ở từng bước chưa chắc cho ra câu tốt nhất?
2. Với $B = 3$, hãy kể lại việc gì xảy ra từ bước 1 sang bước 2.
3. Vì sao beam search thích câu ngắn, và $\alpha$ điều chỉnh điều đó ra sao?
4. Khi đồng nghiệp đề xuất tăng $B$ để sửa một lỗi dịch, bạn sẽ kiểm tra gì trước?

## 11. Câu hỏi ôn tập

### Câu 1

Hạn chế cốt lõi của greedy search khi sinh câu dịch là gì?

A. Nó phải liệt kê mọi câu có thể có trước khi chọn từ đầu tiên  
B. Nó giữ quá nhiều câu dở dang nên tốn nhiều bộ nhớ ở mỗi bước  
C. Nó chọn tốt từng bước nhưng không bảo đảm tốt cho cả câu  
D. Nó chỉ dùng được khi câu đầu vào và câu đầu ra dài bằng nhau  

**Đáp án:** C. **Giải thích:** Lựa chọn tốt nhất tại chỗ có thể dẫn đến phần tiếp theo có xác suất thấp. A sai vì greedy search không liệt kê mọi câu. B sai vì nó chỉ giữ một câu. D sai vì độ dài đầu vào và đầu ra có thể khác nhau.

### Câu 2

Vì sao beam search thường cộng log xác suất thay vì nhân các xác suất?

A. Để tránh tràn số dưới mà vẫn giữ nguyên thứ hạng các câu  
B. Để xóa hoàn toàn xu hướng ưu tiên câu ngắn của thuật toán  
C. Để giảm số từ trong từ vựng phải xét ở mỗi bước tìm kiếm  
D. Để bảo đảm thuật toán luôn tìm được câu có xác suất cao nhất  

**Đáp án:** A. **Giải thích:** Tổng log ổn định về số học, và log đơn điệu tăng nên thứ hạng không đổi. B sai vì câu dài vẫn có tổng âm hơn. C sai vì số từ cần xét không đổi. D sai vì beam search vẫn là tìm kiếm xấp xỉ.

### Câu 3

Beam search có beam width bằng 3 và từ vựng gồm 10.000 từ. Ở bước chọn từ thứ hai, chưa câu nào kết thúc, có bao nhiêu cặp hai từ được chấm điểm?

A. 10.000 cặp, vì mỗi bước chỉ duyệt từ vựng một lần  
B. 100.000.000 cặp, vì phải ghép mọi từ đầu với mọi từ sau  
C. 3 cặp, vì thuật toán chỉ giữ lại ba lựa chọn tốt nhất  
D. 30.000 cặp, vì mỗi từ đã giữ được ghép với cả từ vựng  

**Đáp án:** D. **Giải thích:** Có $3 \times 10000 = 30000$ cặp. A bỏ qua việc có ba nhánh. B là khi không loại từ đầu nào. C là số cặp được giữ lại sau khi chấm, không phải số cặp được chấm.

### Câu 4

Phân tích lỗi cho thấy phần lớn câu dịch sai là do mô hình RNN. Những hành động nào phù hợp? (chọn nhiều)

A. Thu thập thêm dữ liệu huấn luyện  
B. Chỉ tăng beam width và giữ nguyên mô hình  
C. Thêm regularization nếu mô hình đang overfitting  
D. Thử một kiến trúc mạng khác  

**Đáp án:** A, C, D. **Giải thích:** Cả ba đều tác động vào cách mô hình chấm điểm câu. B sai vì tăng beam width chỉ làm việc tìm kiếm kỹ hơn, không sửa điểm số mà mô hình đưa ra.

### Câu 5

Đúng hay sai: Khi beam width bằng 1, beam search chọn từ giống như greedy search.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với $B = 1$, mỗi bước chỉ giữ một chuỗi tốt nhất, tức là luôn lấy từ có xác suất cao nhất nối vào chuỗi hiện có.

### Câu 6

Hệ thống dịch không dùng chuẩn hóa độ dài cho ra câu sai. Kiểm tra cho thấy mô hình chấm câu dịch đúng của người cao hơn câu của hệ thống. Kết luận nào hợp lý?

A. Lỗi do mô hình RNN, vì câu cuối cùng hệ thống đưa ra bị sai  
B. Lỗi do beam search, vì nó không tìm ra câu có điểm cao hơn  
C. Lỗi do dữ liệu, vì câu của người không có trong tập huấn luyện  
D. Chưa thể kết luận, vì phải huấn luyện lại mô hình rồi mới so được  

**Đáp án:** B. **Giải thích:** Mô hình đã ưu tiên đúng câu, nhưng thuật toán tìm kiếm trả về câu điểm thấp hơn. A sai vì điểm số của mô hình không sai trong phép so này. C không suy ra được từ dữ kiện. D sai vì chỉ cần mô hình hiện tại để tính hai xác suất.

### Câu 7

Trong công thức chuẩn hóa chia tổng log xác suất cho $T_y^{\alpha}$, đặt $\alpha = 0$ có nghĩa là gì?

A. Chia tổng log cho đúng số từ của câu, tức lấy trung bình mỗi từ  
B. Bỏ toàn bộ log xác suất và chọn câu chỉ dựa vào độ dài  
C. Không chuẩn hóa, vì mẫu số bằng 1 với mọi độ dài câu  
D. Chuẩn hóa ở mức trung gian, thường dùng cho dịch máy  

**Đáp án:** C. **Giải thích:** $T_y^0 = 1$ nên điểm chính là tổng log. A ứng với $\alpha = 1$. B sai vì tổng log vẫn là tử số. D ứng với giá trị nằm giữa 0 và 1, chẳng hạn 0,7.

### Câu 8

Câu hỏi tự luận: Vì sao beam search có xu hướng chọn câu ngắn, và chuẩn hóa độ dài khắc phục ra sao?

**Đáp án:** Mỗi từ thêm vào góp một log xác suất không dương, nên câu dài thường có tổng thấp hơn và bị xếp sau câu ngắn. Chia tổng log cho $T_y^{\alpha}$, với $\alpha$ thường khoảng 0,7, giúp so sánh các câu khác độ dài công bằng hơn.

## 12. Tóm tắt kiến thức

- Greedy search chọn từng từ tốt nhất nên có thể bỏ lỡ câu tốt nhất; thử mọi câu thì quá tốn kém.
- Beam search giữ $B$ chuỗi tốt nhất ở mỗi bước; $B = 1$ là greedy search, $B$ lớn thì tìm kỹ hơn nhưng tốn hơn.
- Cộng log xác suất giúp tránh tràn số dưới mà không đổi thứ hạng.
- Chuẩn hóa bằng $T_y^{\alpha}$ giảm thiên vị câu ngắn.
- Điểm của $y^*$ cao hơn $\hat{y}$ thì lỗi do beam search; ngược lại hoặc bằng nhau thì lỗi do mô hình.
- Tổng hợp tỉ lệ lỗi trên tập phát triển rồi mới quyết định nên cải thiện phần nào.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
2. Nên tự đọc thêm: beam search, greedy decoding, length normalization trong neural machine translation, error analysis cho mô hình chuỗi, top-k sampling và nucleus sampling.

## 14. Bài học tiếp theo

Học tiếp [BLEU và cơ chế attention](./03-bleu-va-co-che-attention.md) để biết cách chấm điểm bản dịch một cách tự động và giúp mô hình xử lý câu dài tốt hơn.
