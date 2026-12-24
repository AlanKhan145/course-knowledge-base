---
id: "dl5--14"
title: "Ôn tập: Seq2seq, attention và tiếng nói"
description: "Hệ thống lại encoder-decoder, beam search, BLEU, attention và nhận dạng tiếng nói, rồi tự kiểm tra bằng đề ôn tập có lời giải."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "seq2seq", "attention", "beam-search", "speech-recognition"]
objectives:
  - "Giải thích cách mô hình encoder-decoder và attention biến một chuỗi thành một chuỗi khác"
  - "Vận dụng beam search, chuẩn hóa độ dài và phân tích lỗi để chẩn đoán một hệ thống dịch"
  - "Tính được độ chính xác n-gram đã điều chỉnh của BLEU và vector ngữ cảnh của attention"
  - "So sánh attention với CTC và mô tả cách gán nhãn cho bài toán phát hiện từ khóa"
prerequisites:
  - "Bài trước: Nhận dạng tiếng nói và phát hiện từ khóa"
assessment: true
---

# Ôn tập: Seq2seq, attention và tiếng nói

> [!SUMMARY] Tóm tắt nhanh
> Module này xoay quanh một bài toán: đọc một chuỗi và sinh ra một chuỗi khác có độ dài có thể khác. Bài ôn gom lại cách xây mô hình, cách tìm và chấm đầu ra, rồi kiểm tra mức hiểu của bạn bằng 16 câu hỏi.

## 1. Tổng quan

Module đã đi qua năm mảng nội dung:

- **Seq2seq**: kiến trúc encoder-decoder cho dịch máy và tạo chú thích ảnh.
- **Tìm kiếm đầu ra**: greedy search, beam search, chuẩn hóa độ dài và phân tích lỗi.
- **Đánh giá**: điểm BLEU cho bài toán có nhiều đáp án đúng.
- **Attention**: cho decoder nhìn lại đúng phần cần thiết của đầu vào.
- **Âm thanh**: nhận dạng tiếng nói bằng attention hoặc CTC, và phát hiện từ kích hoạt.

Bài ôn giúp bạn nối các mảng này thành một quy trình: xây mô hình, tìm đầu ra, chấm điểm, rồi tìm xem lỗi nằm ở đâu.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao mô hình dịch máy là một mô hình ngôn ngữ có điều kiện.
- [ ] Chạy tay được vài bước beam search và xác định lỗi thuộc về thuật toán tìm kiếm hay mô hình.
- [ ] Tính được độ chính xác n-gram đã điều chỉnh và vector ngữ cảnh của attention.
- [ ] Giải mã được một chuỗi đầu ra CTC và gán nhãn cho bài toán từ kích hoạt.

## 3. Kiến thức cần chuẩn bị

Nếu còn thấy mơ hồ ở phần nào, hãy xem lại bài tương ứng trước khi làm đề:

- [Mô hình sequence to sequence](./01-mo-hinh-sequence-to-sequence.md)
- [Beam search và phân tích lỗi](./02-beam-search-va-phan-tich-loi.md)
- [BLEU và cơ chế attention](./03-bleu-va-co-che-attention.md)
- Bài trước: [Nhận dạng tiếng nói và phát hiện từ khóa](./04-nhan-dang-tieng-noi-va-phat-hien-tu-khoa.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Chuỗi đầu vào"] --> B["Encoder"]
    B --> C["Decoder"]
    B --> D["Attention"]
    D --> C
    C --> E["Beam search"]
    E --> F["Phân tích lỗi"]
    E --> G["Đánh giá bằng BLEU"]
    A --> H["Âm thanh dạng spectrogram"]
    H --> I["CTC hoặc attention"]
    H --> J["Phát hiện từ kích hoạt"]
```

Encoder đọc đầu vào, decoder sinh đầu ra từng phần tử một. Attention là đường nối thêm, giúp decoder không phải dựa vào một vector duy nhất. Beam search chọn câu đầu ra, còn BLEU và phân tích lỗi cho biết hệ thống tốt đến đâu và nên sửa chỗ nào. Với âm thanh, spectrogram là dạng đầu vào thường dùng cho cả nhận dạng tiếng nói lẫn phát hiện từ kích hoạt.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Sequence to sequence** (chuỗi sang chuỗi) | Mô hình biến một chuỗi đầu vào thành một chuỗi đầu ra, hai độ dài có thể khác nhau | Dịch máy, tóm tắt văn bản, tạo phụ đề |
| **Encoder** (mạng mã hóa) | Mạng đọc đầu vào và tạo biểu diễn số; với văn bản thường là LSTM hoặc GRU | Đọc câu tiếng Pháp |
| **Decoder** (mạng giải mã) | Mạng sinh đầu ra từng từ, từ vừa sinh được đưa lại làm đầu vào, dừng ở token kết thúc câu | Viết câu tiếng Anh |
| **Conditional language model** (mô hình ngôn ngữ có điều kiện) | Mô hình ước lượng $P(y \vert x)$ thay vì $P(y)$ | Xác suất câu tiếng Anh khi biết câu tiếng Pháp |
| **Image captioning** (tạo chú thích ảnh) | CNN trích đặc trưng ảnh, RNN sinh câu mô tả | Ảnh mèo cho ra "A cat sitting on a chair" |
| **Greedy search** (tìm kiếm tham lam) | Mỗi bước chỉ lấy từ có xác suất cao nhất | Nhanh nhưng dễ ra câu dài dòng |
| **Beam search** (tìm kiếm chùm) | Thuật toán tìm kiếm xấp xỉ, mỗi bước giữ $B$ ứng viên tốt nhất | $B = 3$ giữ ba câu dở dang |
| **Beam width** (độ rộng chùm) | Số ứng viên $B$ được giữ lại; lớn thì tìm kỹ hơn nhưng tốn hơn | $B = 1$ chính là greedy search |
| **Numerical underflow** (tràn số dưới) | Tích nhiều số nhỏ hơn 1 nhỏ đến mức máy không lưu chính xác được | Khắc phục bằng tổng log xác suất |
| **Length normalization** (chuẩn hóa độ dài) | Chia tổng log xác suất cho $T_y^{\alpha}$ để bớt thiên vị câu ngắn | $\alpha$ khoảng 0,7 |
| **Error analysis** (phân tích lỗi) | So $P(y^* \vert x)$ với $P(\hat{y} \vert x)$ để quy lỗi cho beam search hoặc mô hình | Ghi "B" hoặc "R" cho từng câu sai |
| **BLEU** (Bilingual Evaluation Understudy) | Điểm so bản dịch máy với một hoặc nhiều bản dịch tham chiếu của người | Dùng cho dịch máy, chú thích ảnh |
| **Modified precision** (độ chính xác đã điều chỉnh) | Mỗi n-gram chỉ được tính tối đa bằng số lần nó xuất hiện trong một câu tham chiếu | Lặp "the" nhiều lần không được lợi |
| **Brevity penalty** (phạt câu ngắn) | Hệ số làm giảm BLEU khi bản dịch máy ngắn hơn tham chiếu | Dịch cụt bị trừ điểm |
| **Attention** (cơ chế chú ý) | Cho decoder tập trung vào các phần liên quan của đầu vào ở mỗi bước | Khi viết "Africa" nhìn nhiều vào "l'Afrique" |
| **Attention weights** (trọng số chú ý) | $\alpha^{<t,t'>}$: mức chú ý tới vị trí đầu vào $t'$ khi sinh từ thứ $t$; không âm, tổng theo $t'$ bằng 1 | 0,6 – 0,3 – 0,1 |
| **Context vector** (vector ngữ cảnh) | Tổng có trọng số của các đặc trưng đầu vào | $c^{<t>} = \sum_{t'} \alpha^{<t,t'>} a^{<t'>}$ |
| **Bidirectional RNN** (RNN hai chiều) | RNN đọc cả xuôi lẫn ngược rồi ghép hai đặc trưng | Mỗi từ biết ngữ cảnh hai phía |
| **Spectrogram** (phổ tần số theo thời gian) | Biểu diễn âm thanh: ngang là thời gian, dọc là tần số, màu là năng lượng | Đầu vào cho mô hình tiếng nói |
| **Phoneme** (âm vị) | Đơn vị âm thanh cơ bản, được dùng trong hệ thống truyền thống | Mô hình đầu-cuối không cần bước này |
| **End-to-end** (đầu-cuối) | Học thẳng từ âm thanh sang văn bản, cần nhiều dữ liệu | Không qua âm vị |
| **CTC** (Connectionist Temporal Classification) | Cách huấn luyện khi số bước đầu vào lớn hơn nhiều số ký tự đầu ra, dùng ký tự trống | "aa_b" cho ra "ab" |
| **Trigger word detection** (phát hiện từ kích hoạt) | Phát hiện thời điểm người dùng nói xong một từ đánh thức thiết bị | "Alexa", "Hey Siri" |

Ba công thức nên thuộc.

Mục tiêu của beam search có chuẩn hóa độ dài:

$$\arg\max_y \frac{1}{T_y^{\alpha}} \sum_{t=1}^{T_y} \log P(y^{<t>} \vert x, y^{<1>}, \dots, y^{<t-1>})$$

BLEU với n-gram từ 1 đến 4, trong đó $P_n$ là độ chính xác đã điều chỉnh, $c$ là độ dài bản dịch máy và $r$ là độ dài tham chiếu:

$$\text{BLEU} = BP \times \exp\left(\frac{1}{4}\sum_{n=1}^{4} \log P_n\right), \quad BP = \begin{cases} 1 & \text{nếu } c > r \\ \exp(1 - r/c) & \text{nếu } c \le r \end{cases}$$

Trọng số attention, với điểm số $e^{<t,t'>}$ do một mạng nhỏ tính từ $s^{<t-1>}$ và $a^{<t'>}$:

$$\alpha^{<t,t'>} = \frac{\exp(e^{<t,t'>})}{\sum_{k=1}^{T_x} \exp(e^{<t,k>})}$$

## 6. Ví dụ minh họa

Ba lời giải mẫu dưới đây ứng với Câu 5, Câu 7 và Câu 9. Bạn nên tự làm ba câu đó trước khi đọc.

### Mẫu 1: chuẩn hóa độ dài (Câu 5)

Đề cho câu X dài 4 từ có tổng log xác suất $-4{,}0$ và câu Y dài 8 từ có tổng $-6{,}4$, với $\alpha = 1$.

1. Chia cho độ dài: X được $-4{,}0 / 4 = -1{,}0$. Y được $-6{,}4 / 8 = -0{,}8$.
2. Điểm lớn hơn là điểm tốt hơn. Vì $-0{,}8 > -1{,}0$ nên chọn Y.
3. Loại phương án "chọn X vì $-4{,}0 > -6{,}4$": đó là so tổng chưa chuẩn hóa, ứng với $\alpha = 0$.
4. Loại phương án "chọn X vì $-1{,}0 < -0{,}8$": hiểu ngược chiều, ta đang tìm giá trị lớn nhất.
5. Loại phương án "hai câu bằng nhau": hai điểm sau khi chia khác nhau.

### Mẫu 2: lỗi do đâu (Câu 7)

Đề cho $P(y^* \vert x)$ nhỏ hơn $P(\hat{y} \vert x)$, trong khi $y^*$ mới là bản dịch đúng.

1. Việc của beam search chỉ là tìm câu có điểm cao. Nó đã trả về $\hat{y}$, câu có điểm cao hơn $y^*$. Nó làm đúng việc của mình.
2. Mô hình RNN lại chấm câu sai cao hơn câu đúng. Lỗi nằm ở mô hình.
3. Loại phương án "tăng $B$": tìm kỹ hơn cũng không khiến mô hình chấm $y^*$ cao lên.
4. Loại phương án đổ lỗi cho BLEU: BLEU chỉ chấm điểm sau khi đã dịch, không tham gia sinh câu.

Nếu hệ thống dùng chuẩn hóa độ dài, hãy so hai **điểm đã chuẩn hóa**, vì đó mới là đại lượng beam search tối ưu.

### Mẫu 3: bigram đã điều chỉnh (Câu 9)

Bản dịch máy là "the cat the cat on the mat". Hai câu tham chiếu là "the cat is on the mat" và "there is a cat on the mat".

| Bigram của bản dịch máy | Số lần xuất hiện | Số lần được tính |
|---|---|---|
| the cat | 2 | 1 |
| cat the | 1 | 0 |
| cat on | 1 | 1 |
| on the | 1 | 1 |
| the mat | 1 | 1 |
| Tổng | 6 | 4 |

Kết quả tính tay là $P_2 = 4/6$. Phương án $5/6$ quên cắt số lần của "the cat". Phương án $5/7$ là độ chính xác unigram, không phải bigram. Phương án $3/6$ chỉ đối chiếu với câu tham chiếu thứ nhất nên bỏ sót "cat on".

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Mô hình ngôn ngữ và mô hình dịch máy | Mô hình ngôn ngữ ước lượng $P(y)$ và khởi đầu từ vector 0. Mô hình dịch ước lượng $P(y \vert x)$ và khởi đầu từ biểu diễn của encoder |
| Lấy mẫu và tìm câu tốt nhất | Lấy mẫu cho mỗi lần một câu khác nhau, hợp để sinh văn bản. Dịch máy cần câu có xác suất cao |
| Lấy log và chuẩn hóa độ dài | Log chống tràn số dưới và không đổi câu thắng. Chuẩn hóa độ dài giảm thiên vị câu ngắn và có thể đổi câu thắng |
| Beam search và tìm kiếm chính xác | Beam search là xấp xỉ, không bảo đảm tìm được câu có xác suất cao nhất |
| $T_x$ và $T_y$ | $T_x$ là độ dài đầu vào, $T_y$ là độ dài đầu ra. Số trọng số attention cần tính tỉ lệ với $T_x \times T_y$ |
| Gộp lặp và xóa ký tự trống trong CTC | Gộp các ký tự lặp liền nhau trước, xóa ký tự trống sau. Làm ngược sẽ mất chữ kép |
| Nhãn 0 và nhãn 1 của từ kích hoạt | Nhãn 1 đặt ngay sau khi từ kích hoạt được nói xong, không đặt trong toàn bộ đoạn đang nói |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Chuỗi minh họa "ttt_h_eee___ qqq__" chỉ giải mã thành "the q", tức phần đầu của câu "the quick brown fox", không phải cả câu. Ngoài ra, mô hình ngôn ngữ không chỉ nhận một từ hay cụm từ làm đầu vào: nó dự đoán từ tiếp theo dựa trên toàn bộ phần đã đọc trước đó.

> [!TIP] Mẹo chẩn đoán
> Khi một hệ thống dịch cho kết quả kém, đừng tăng $B$ ngay. Hãy lấy các câu sai trên tập dev, đánh dấu "B" hoặc "R", rồi sửa phần chiếm tỉ lệ lỗi lớn hơn.

## 8. Câu hỏi ôn tập

### Câu 1

Mô hình dịch máy encoder-decoder khác mô hình ngôn ngữ thông thường ở điểm cốt lõi nào?

A. Nó chỉ dự đoán đúng một từ tiếp theo thay vì ước lượng xác suất của cả câu  
B. Nó ước lượng xác suất câu đầu ra với điều kiện đã biết câu đầu vào  
C. Nó bắt buộc câu đầu ra phải có số từ bằng đúng số từ của câu đầu vào  
D. Nó thay mạng nơ-ron bằng một bảng tra cứu từ điển giữa hai ngôn ngữ  

**Đáp án:** B. **Giải thích:** Mô hình dịch là mô hình ngôn ngữ có điều kiện, ước lượng $P(y \vert x)$; decoder được khởi tạo bằng biểu diễn của encoder. A sai vì nó vẫn tính xác suất cả câu. C sai vì hai độ dài có thể khác nhau. D sai vì cả encoder và decoder đều là mạng nơ-ron.

### Câu 2

Giả sử một nhóm muốn xây hệ thống viết một câu mô tả cho mỗi ảnh sản phẩm. Thiết kế nào phù hợp nhất với kiến trúc encoder-decoder?

A. RNN đọc từng điểm ảnh làm encoder, một bộ phân loại chọn một nhãn làm decoder  
B. CNN đọc câu mô tả làm encoder, RNN vẽ lại ảnh sản phẩm làm decoder  
C. CNN trích đặc trưng ảnh làm encoder, RNN sinh từng từ mô tả làm decoder  
D. CNN phân loại ảnh vào một nhóm, rồi trả về câu mẫu cố định của nhóm đó  

**Đáp án:** C. **Giải thích:** Mạng CNN (chẳng hạn AlexNet hoặc ResNet) biến ảnh thành vector đặc trưng, RNN dùng vector đó để sinh câu. A chỉ cho ra một nhãn. B đảo ngược đầu vào và đầu ra. D không sinh chuỗi mới theo nội dung ảnh.

### Câu 3

Đúng hay sai: Beam search với độ rộng $B = 1$ hoạt động giống greedy search.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi chỉ giữ một ứng viên, mỗi bước thuật toán lấy đúng từ có xác suất cao nhất theo phần câu đang có. Đó chính là greedy search.

### Câu 4

Một hệ thống chạy beam search với $B = 3$ và từ điển 10.000 từ. Ở bước chọn từ thứ hai, có bao nhiêu cặp ứng viên được xét trước khi giữ lại 3 cặp?

A. 3  
B. 10.000  
C. 10.003  
D. 30.000  

**Đáp án:** D. **Giải thích:** Mỗi từ trong 3 từ đầu tiên được mở rộng bằng cả 10.000 từ, nên có $3 \times 10{.}000 = 30{.}000$ cặp. A là số cặp được giữ lại. B là trường hợp chỉ mở rộng một ứng viên. C là phép cộng, không đúng với cách mở rộng.

### Câu 5

Beam search có hai câu hoàn chỉnh: câu X dài 4 từ, tổng log xác suất là $-4{,}0$; câu Y dài 8 từ, tổng log xác suất là $-6{,}4$. Với chuẩn hóa độ dài $\alpha = 1$, kết luận nào đúng?

A. Chọn Y, vì điểm chuẩn hóa $-0{,}8$ lớn hơn $-1{,}0$  
B. Chọn X, vì tổng log xác suất $-4{,}0$ lớn hơn $-6{,}4$  
C. Chọn X, vì điểm chuẩn hóa $-1{,}0$ nhỏ hơn $-0{,}8$  
D. Hai câu ngang nhau, vì chuẩn hóa đã xóa khác biệt độ dài  

**Đáp án:** A. **Giải thích:** Điểm của X là $-4{,}0/4 = -1{,}0$, của Y là $-6{,}4/8 = -0{,}8$; ta chọn điểm lớn hơn. B bỏ qua chuẩn hóa. C so sánh ngược chiều. D sai vì hai điểm khác nhau.

### Câu 6

Đúng hay sai: Thay tích các xác suất bằng tổng các log xác suất làm thay đổi câu được xếp hạng cao nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hàm log đơn điệu tăng nên thứ tự giữa các câu được giữ nguyên. Lợi ích là ổn định số học, tránh tràn số dưới. Việc đổi thứ hạng chỉ có thể đến từ bước chuẩn hóa độ dài.

### Câu 7

Giả sử bản dịch của người là $y^*$, beam search trả về câu $\hat{y}$ sai nghĩa, và mô hình cho $P(y^* \vert x) < P(\hat{y} \vert x)$. Hệ thống không dùng chuẩn hóa độ dài. Kết luận nào hợp lý?

A. Lỗi do beam search, cần tăng độ rộng chùm để tìm được $y^*$  
B. Lỗi do beam search, cần đổi từ tổng log sang tích xác suất  
C. Lỗi do mô hình RNN, vì nó chấm câu sai cao hơn câu đúng  
D. Lỗi do thước đo BLEU, vì nó có ít câu tham chiếu để so  

**Đáp án:** C. **Giải thích:** Beam search đã tìm được câu có xác suất cao hơn câu đúng, nên phần chấm xác suất của mô hình có vấn đề. A không giúp vì $y^*$ vẫn bị chấm thấp hơn. B không đổi thứ hạng mà còn dễ gây tràn số. D sai vì BLEU không tham gia sinh câu.

### Câu 8

Phân tích lỗi trên tập dev cho thấy phần lớn lỗi thuộc về mô hình RNN. Những hành động nào phù hợp? (chọn nhiều)

A. Thu thập thêm dữ liệu song ngữ để huấn luyện  
B. Chỉ tăng beam width và giữ nguyên mô hình  
C. Thử thêm regularization hoặc một kiến trúc khác  
D. Chuyển sang greedy search để giảm số ứng viên  

**Đáp án:** A, C. **Giải thích:** Lỗi của mô hình phải sửa ở mô hình: thêm dữ liệu, regularization, đổi kiến trúc. B và D chỉ thay đổi cách tìm kiếm, không làm mô hình chấm xác suất đúng hơn.

### Câu 9

Bản dịch máy là "the cat the cat on the mat". Hai câu tham chiếu là "the cat is on the mat" và "there is a cat on the mat". Độ chính xác bigram đã điều chỉnh $P_2$ bằng bao nhiêu?

A. $5/6$  
B. $4/6$  
C. $5/7$  
D. $3/6$  

**Đáp án:** B. **Giải thích:** Bản dịch máy có 6 bigram. "the cat" xuất hiện 2 lần nhưng chỉ được tính 1; "cat on", "on the", "the mat" mỗi cái được tính 1; "cat the" được tính 0. Tổng là 4, nên $P_2 = 4/6$.

### Câu 10

Những nhận định nào về BLEU là đúng? (chọn nhiều)

A. BLEU yêu cầu mỗi câu nguồn chỉ được có một bản dịch tham chiếu duy nhất  
B. Độ chính xác đã điều chỉnh ngăn việc lặp một từ để lấy điểm cao  
C. Brevity penalty làm giảm điểm khi bản dịch máy dài hơn câu tham chiếu  
D. BLEU phù hợp với bài toán có nhiều đầu ra tốt như tạo chú thích ảnh  

**Đáp án:** B, D. **Giải thích:** Cắt số lần đếm khiến việc lặp từ không có lợi, và BLEU được dùng cho dịch máy lẫn chú thích ảnh. A sai vì BLEU dùng được nhiều câu tham chiếu. C sai vì brevity penalty phạt câu quá ngắn; câu quá dài đã bị độ chính xác làm giảm điểm.

### Câu 11

Ở một bước giải mã, ba vị trí đầu vào có trọng số attention là 0,6; 0,3; 0,1 và đặc trưng (một chiều) lần lượt là 2; 4; 10. Vector ngữ cảnh bằng bao nhiêu?

A. 16,0  
B. 5,3  
C. 3,4  
D. 2,0  

**Đáp án:** C. **Giải thích:** $0{,}6 \times 2 + 0{,}3 \times 4 + 0{,}1 \times 10 = 1{,}2 + 1{,}2 + 1{,}0 = 3{,}4$. A là tổng không trọng số. B xấp xỉ trung bình cộng đơn giản. D chỉ lấy vị trí có trọng số lớn nhất.

### Câu 12

Phát biểu nào về trọng số attention $\alpha^{<t,t'>}$ là đúng?

A. Chúng được người thiết kế đặt thủ công theo vị trí từ trong hai câu  
B. Chúng được tính một lần cho cả câu rồi dùng lại ở mọi bước giải mã  
C. Chúng có thể âm khi từ đầu vào làm giảm xác suất của từ đang sinh  
D. Chúng không âm và có tổng bằng 1 khi cộng theo mọi vị trí đầu vào  

**Đáp án:** D. **Giải thích:** Softmax trên các điểm $e^{<t,t'>}$ cho trọng số không âm, tổng theo $t'$ bằng 1. A sai vì một mạng nhỏ học các điểm số này bằng lan truyền ngược. B sai vì trọng số được tính lại ở mỗi bước $t$. C sai vì đầu ra softmax không âm.

### Câu 13

Một mô hình CTC xuất ra chuỗi "hh_e_ll_l_oo", trong đó "_" là ký tự trống. Kết quả giải mã là gì?

A. hello  
B. helo  
C. hhelllloo  
D. heo  

**Đáp án:** A. **Giải thích:** Gộp các ký tự lặp liền nhau được "h_e_l_l_o", sau đó xóa ký tự trống được "hello". Hai chữ "l" được giữ vì có ký tự trống ngăn giữa. B là kết quả khi xóa trống trước rồi mới gộp. C không gộp ký tự lặp. D làm mất cả hai chữ "l".

### Câu 14

Giả sử một nhóm huấn luyện mô hình phát hiện từ kích hoạt. Gần như mọi bước thời gian đều có nhãn 0, và mô hình đạt accuracy cao bằng cách luôn đoán 0. Cách xử lý nào phù hợp nhất?

A. Bỏ toàn bộ đoạn âm thanh không chứa từ kích hoạt khỏi cả tập huấn luyện và tập kiểm tra  
B. Gán nhãn 1 cho mọi bước thời gian trước khi từ kích hoạt được nói ra  
C. Giữ nguyên cách gán nhãn và chỉ dùng accuracy để theo dõi tiến bộ  
D. Gán nhãn 1 cho một khoảng ngắn nhiều bước ngay sau khi từ kích hoạt kết thúc  

**Đáp án:** D. **Giải thích:** Kéo dài nhãn 1 trong một khoảng ngắn làm dữ liệu bớt mất cân bằng và giúp mô hình học tốt hơn. A làm mất các ví dụ âm cần thiết và khiến tập kiểm tra không còn giống thực tế. B gán nhãn sai thời điểm. C không giải quyết gì, vì accuracy cao vẫn có thể đi kèm việc không bao giờ phát hiện được từ khóa.

### Câu 15

Câu tự luận ngắn: Vì sao encoder-decoder không có attention thường dịch kém đi với câu dài, và attention khắc phục bằng cách nào?

**Đáp án:** Không có attention, toàn bộ câu nguồn phải nén vào một biểu diễn cố định nên dễ mất thông tin, hiệu suất giảm khi câu vượt khoảng 30–40 từ (theo tài liệu khóa học). Attention cho decoder tính một vector ngữ cảnh riêng ở mỗi bước, là tổng có trọng số các đặc trưng đầu vào, nên nó nhìn lại được đúng phần đang cần dịch.

### Câu 16

Câu tự luận ngắn: Spectrogram biểu diễn những gì, và CTC giải quyết khó khăn nào của nhận dạng tiếng nói?

**Đáp án:** Spectrogram có trục ngang là thời gian, trục dọc là tần số, màu sắc là năng lượng tại mỗi tần số theo thời gian. CTC xử lý việc số bước thời gian đầu vào lớn hơn nhiều số ký tự đầu ra, bằng cách cho phép mạng xuất ký tự lặp và ký tự trống rồi gộp lại.

## 9. Tóm tắt kiến thức

- Seq2seq gồm encoder đọc đầu vào và decoder sinh đầu ra; dịch máy là mô hình ngôn ngữ có điều kiện $P(y \vert x)$.
- Beam search giữ $B$ ứng viên; dùng tổng log để ổn định số học và chuẩn hóa độ dài để bớt thiên vị câu ngắn.
- Phân tích lỗi so điểm của câu đúng với câu máy chọn: câu đúng cao hơn thì lỗi ở beam search, ngược lại thì lỗi ở mô hình.
- BLEU dựa trên độ chính xác n-gram đã điều chỉnh và phạt câu ngắn.
- Attention tính vector ngữ cảnh mới ở mỗi bước, giúp ích rõ với câu dài, đổi lại chi phí tỉ lệ với $T_x \times T_y$.
- Nhận dạng tiếng nói đầu-cuối không cần âm vị nhưng cần nhiều dữ liệu; có thể dùng attention hoặc CTC.
- Phát hiện từ kích hoạt gán nhãn 1 ngay sau từ khóa và cần xử lý mất cân bằng nhãn.

## 10. Bài học tiếp theo

Attention trong module này vẫn đi cùng RNN, tức là vẫn xử lý tuần tự từng bước. Bài tiếp theo xem điều gì xảy ra khi lấy attention làm thành phần trung tâm: [Transformer và self-attention](../04-transformer/01-transformer-va-self-attention.md).
