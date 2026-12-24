---
id: "dl5--13"
title: "Nhận dạng tiếng nói và phát hiện từ khóa"
description: "Sau bài này, bạn giải thích được cách mô hình chuỗi biến âm thanh thành văn bản, giải mã đầu ra CTC và gán nhãn cho hệ thống phát hiện từ kích hoạt."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "speech-recognition", "spectrogram", "ctc", "trigger-word-detection"]
objectives:
  - "Giải thích cách biểu diễn âm thanh bằng dạng sóng và spectrogram"
  - "So sánh cách tiếp cận dựa trên âm vị, mô hình attention và mô hình CTC"
  - "Vận dụng quy tắc gộp của CTC để giải mã một chuỗi ký tự đầu ra"
  - "Gán nhãn mục tiêu cho bài toán phát hiện từ kích hoạt và xử lý mất cân bằng nhãn"
prerequisites:
  - "Bài trước: BLEU và cơ chế attention"
assessment: true
---

# Nhận dạng tiếng nói và phát hiện từ khóa

> [!SUMMARY] Tóm tắt nhanh
> Mô hình chuỗi có thể chuyển âm thanh thành văn bản, hoặc nghe liên tục để bắt đúng một từ đánh thức thiết bị. Bài này trình bày cách biểu diễn âm thanh, thuật toán CTC và cách gán nhãn cho bộ phát hiện từ kích hoạt.

## 1. Tổng quan

Một trong những tiến bộ đáng kể của mô hình **sequence-to-sequence** (chuỗi sang chuỗi) là nhận dạng tiếng nói với độ chính xác cao. Đầu vào $x$ là một đoạn âm thanh, đầu ra $y$ là văn bản tương ứng. Công nghệ này đứng sau trợ lý ảo, công cụ phiên âm tự động và hệ thống dịch giọng nói. Sau khi đã học beam search và attention cho dịch máy, bạn sẽ thấy cùng bộ công cụ đó được dùng cho âm thanh. Phần cuối bài xét một bài toán nhỏ hơn nhưng rất gần gũi: phát hiện từ đánh thức thiết bị.

## 2. Mục tiêu học tập

- [ ] Giải thích được cách biểu diễn âm thanh bằng dạng sóng và spectrogram.
- [ ] So sánh được cách tiếp cận dựa trên âm vị, mô hình attention và mô hình CTC.
- [ ] Vận dụng được quy tắc gộp của CTC để giải mã chuỗi ký tự đầu ra.
- [ ] Gán được nhãn mục tiêu cho bài toán phát hiện từ kích hoạt và xử lý mất cân bằng nhãn.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [BLEU và cơ chế attention](./03-bleu-va-co-che-attention.md).

Hai ý cần nhớ:

- **RNN** (mạng nơ-ron hồi quy) đọc chuỗi theo từng bước thời gian và mang theo trạng thái ẩn từ bước trước sang bước sau.
- **Attention** (cơ chế chú ý) cho phép bộ giải mã, khi sinh mỗi phần tử đầu ra, tập trung vào một số vị trí của đầu vào thay vì nén mọi thứ vào một vectơ.

## 4. Thử đoán trước

1. Một đoạn ghi âm 10 giây được cắt thành 100 khung mỗi giây, còn câu nói chỉ có khoảng 20 ký tự. Mạng phải xử lý sự chênh lệch này thế nào?
2. Nếu mạng xuất ra chuỗi `cc_aa_t`, bạn nghĩ nó muốn nói từ gì?
3. Một chiếc loa thông minh nghe cả ngày nhưng hiếm khi được gọi tên. Điều đó gây khó gì khi huấn luyện?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu âm thanh

Âm thanh là sự dao động rất nhỏ của áp suất không khí. **Microphone** (micrô) đo các thay đổi đó theo thời gian. Khi vẽ lên đồ thị, ta được **waveform** (dạng sóng):

- Trục ngang là thời gian.
- Trục dọc là áp suất không khí mà micrô thu được.

Tai người cũng nghe bằng cách cảm nhận các thay đổi áp suất này. Trong máy tính, dạng sóng là một dãy số rất dài, vì mỗi giây có hàng nghìn mẫu đo.

### 5.2. Spectrogram

Người nghe không xử lý trực tiếp từng điểm của dạng sóng. Tai có một bước phân tách âm thanh theo tần số trước khi não hiểu được. Máy cũng thường làm một bước **preprocessing** (tiền xử lý) tương tự: tạo **spectrogram** (phổ tần số theo thời gian).

| Thành phần | Dạng sóng | Spectrogram |
|---|---|---|
| Trục ngang | Thời gian | Thời gian |
| Trục dọc | Áp suất không khí | Tần số |
| Giá trị thể hiện | Độ lệch áp suất tại một thời điểm | Màu sắc cho biết năng lượng ở mỗi tần số |
| Dễ nhận ra | Đoạn to, đoạn im lặng | Âm cao, âm trầm và cách chúng biến đổi |

Spectrogram được tính bằng cách trượt một cửa sổ ngắn dọc tín hiệu, rồi đo xem trong mỗi cửa sổ có những tần số nào. Mỗi cửa sổ cho một cột, tức một vectơ đặc trưng $x^{\langle t \rangle}$.

### 5.3. Từ âm vị đến học đầu-cuối

Trước đây, hệ thống nhận dạng tiếng nói thường dựa trên **phoneme** (âm vị), tức đơn vị âm thanh cơ bản để phân biệt các từ. Các nhà ngôn ngữ học định nghĩa bộ âm vị, rồi kỹ sư xây hệ thống nhận ra âm vị trước và ghép thành từ sau. Ví dụ, từ "the" gồm hai âm, đọc gần như "d" và "ơ". Từ "quick" gồm bốn âm, gần như "k", "u", "i", "k".

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cách ghi âm vị chuẩn theo bảng phiên âm quốc tế là /ð ə/ cho "the" và /k w ɪ k/ cho "quick". Các cách viết như "de" hay "ku, wu, ik, k" chỉ là mô phỏng gần đúng.

Cách tiếp cận **end-to-end deep learning** (học sâu đầu-cuối) bỏ bước trung gian này: mạng học ánh xạ thẳng từ âm thanh sang ký tự. Điều đó khả thi nhờ hai yếu tố là tập dữ liệu lớn hơn nhiều và thuật toán học sâu hiệu quả hơn.

### 5.4. Cần bao nhiêu dữ liệu

Các mốc sau là số giờ âm thanh đã có bản chép lời, theo tài liệu khóa học.

| Quy mô | Số giờ | Nhận xét |
|---|---|---|
| Tập học thuật nhỏ | 300 | Được coi là nhỏ |
| Tập học thuật khá | 3.000 | Được coi là hợp lý |
| Hệ thống thương mại | Hơn 10.000 | Mức thường thấy của sản phẩm |
| Hệ thống rất lớn | Trên 100.000 | Chỉ một số hệ thống đạt tới |

Nói chung, càng nhiều dữ liệu phù hợp thì mô hình càng chính xác.

### 5.5. Hai cách xây mô hình

Cách thứ nhất là **attention model** (mô hình chú ý). Âm thanh được đưa vào theo từng khung thời gian. Bộ giải mã sinh bản chép lời từng ký tự một, mỗi lần chú ý vào đoạn âm thanh liên quan.

Cách thứ hai là **CTC** (Connectionist Temporal Classification, phân loại chuỗi theo thời gian kiểu kết nối). Phương pháp này do Alex Graves, Santiago Fernández, Faustino Gomez và Jürgen Schmidhuber đề xuất. Nó giải quyết tình huống số bước đầu vào lớn hơn rất nhiều so với số ký tự đầu ra.

### 5.6. Quy tắc gộp của CTC

CTC dùng một RNN có số đầu ra bằng số đầu vào, $T_y = T_x$. Mỗi bước, mạng chọn một ký tự trong bảng chữ cái, hoặc **blank** (ký tự trống, viết là `_`). Ký tự trống khác với dấu cách giữa hai từ.

Văn bản cuối cùng thu được theo hai bước:

1. Gộp các ký tự giống nhau đứng liền nhau, nếu không bị `_` ngăn cách.
2. Xóa mọi ký tự `_`.

Với câu "the quick brown fox", phần đầu của đầu ra có thể là `ttt_h_eee___ ___qqq__`. Đoạn này gộp thành "the q": `ttt` thành "t", `eee` thành "e", dấu cách được giữ lại và `qqq` thành "q". Nếu các bước sau tiếp tục đúng, kết quả đầy đủ là "the quick brown fox".

### 5.7. Phát hiện từ kích hoạt

**Trigger word detection** (phát hiện từ kích hoạt, hay từ đánh thức) giúp thiết bị chỉ phản hồi khi nghe một từ hoặc cụm từ đặc biệt. Nhận dạng tiếng nói ngày càng tốt đã cho phép nhiều thiết bị được đánh thức bằng giọng nói.

| Thiết bị hoặc trợ lý | Từ kích hoạt |
|---|---|
| Amazon Echo | "Alexa" |
| Baidu DuerOS | "xiaodunihao" |
| Apple Siri | "Hey Siri" |
| Google Home | "Okay Google" |

Người dùng ra lệnh mà không cần chạm vào thiết bị. Chẳng hạn, bạn bước vào phòng khách, nói "Alexa, bây giờ là mấy giờ?" và Amazon Echo trả lời. Một số người còn tự làm dự án bật, tắt đèn bằng từ kích hoạt.

Hệ thống thường dùng RNN theo chuỗi bước sau:

```mermaid
flowchart LR
    A["Đoạn âm thanh"] --> B["Tính spectrogram"]
    B --> C["Chuỗi đặc trưng x1, x2, x3"]
    C --> D["RNN"]
    D --> E["Dự đoán y ở mỗi bước"]
    E --> F["Kích hoạt khi y gần 1"]
```

### 5.8. Nhãn mục tiêu

Mỗi bước thời gian có một nhãn $y^{\langle t \rangle}$ bằng 0 hoặc 1:

- Trước khi từ kích hoạt xuất hiện, và trong lúc nó đang được nói, nhãn là 0.
- Ngay sau khi từ kích hoạt được nói xong, nhãn là 1.
- Nếu từ kích hoạt xuất hiện lần nữa, ta lại gán 1 ngay sau điểm kết thúc mới.

Cách này tạo ra rất nhiều số 0 và rất ít số 1. Đó là **class imbalance** (mất cân bằng lớp). Một mẹo đơn giản là gán 1 cho nhiều bước liên tiếp trong một khoảng ngắn sau từ kích hoạt, thay vì chỉ một bước. Hết khoảng đó, nhãn trở lại 0.

## 6. Giải thích chi tiết

### 6.1. Vì sao cần ký tự trống

Giả sử đoạn âm thanh dài 10 giây và được chia thành 100 khung mỗi giây. Tính tay, ta có $10 \times 100 = 1000$ bước đầu vào. Trong khi đó, "the quick brown fox" chỉ có 19 ký tự kể cả dấu cách. CTC cho phép mạng "chờ" bằng ký tự trống, hoặc giữ một ký tự qua nhiều khung.

Ký tự trống còn giúp viết chữ lặp. Từ "hello" có hai chữ "l" liền nhau. Chuỗi `hh_e_ll_lloo` gộp thành "hello" vì có `_` nằm giữa hai nhóm "l". Nếu không có `_`, chuỗi `hheelllloo` chỉ cho ra "helo".

### 6.2. CTC học thế nào khi không biết ký tự nằm ở khung nào

Dữ liệu huấn luyện chỉ có âm thanh và câu chép lời, không ghi mỗi chữ bắt đầu ở khung nào. CTC giải quyết bằng cách cộng xác suất của mọi chuỗi khung $a$ mà sau khi gộp cho ra đúng $y$:

$$P(y \mid x) = \sum_{a \,\to\, y} \; \prod_{t=1}^{T_x} P(a_t \mid x)$$

Hàm mất mát là $-\log P(y \mid x)$. Tổng này được tính hiệu quả bằng quy hoạch động, không cần liệt kê từng chuỗi.

Ví dụ minh họa: có 2 khung, câu đúng là "a", mỗi khung chỉ chọn "a" hoặc `_`. Khung 1 cho "a" xác suất 0,6 và khung 2 cho "a" xác suất 0,3. Tính tay:

| Chuỗi khung | Xác suất | Sau khi gộp |
|---|---|---|
| `aa` | $0{,}6 \times 0{,}3 = 0{,}18$ | a |
| `a_` | $0{,}6 \times 0{,}7 = 0{,}42$ | a |
| `_a` | $0{,}4 \times 0{,}3 = 0{,}12$ | a |
| `__` | $0{,}4 \times 0{,}7 = 0{,}28$ | rỗng |

Vậy $P(\text{a} \mid x) = 0{,}18 + 0{,}42 + 0{,}12 = 0{,}72$.

Hệ thống **Deep Speech** của Baidu dùng CTC để xây một bộ nhận dạng tiếng nói hiệu quả. CTC hợp với các đoạn âm thanh dài có số ký tự đầu ra nhỏ hơn nhiều so với số bước đầu vào.

### 6.3. Chọn attention hay CTC

| Tiêu chí | Mô hình attention | Mô hình CTC |
|---|---|---|
| Cách sinh đầu ra | Từng ký tự, dựa trên ký tự đã sinh | Một ký hiệu cho mỗi bước, rồi gộp |
| Liên kết âm thanh và chữ | Học qua trọng số chú ý | Cộng qua mọi cách căn chỉnh giữ đúng thứ tự |
| Ràng buộc độ dài | Không buộc $T_y = T_x$ | Văn bản không dài hơn số bước đầu vào |
| Điểm cần lưu ý | Khó hơn với đoạn âm thanh rất dài | Giả định các khung độc lập khi đã biết $x$ |

Vì giả định độc lập đó, hệ thống CTC thường được ghép thêm mô hình ngôn ngữ khi giải mã để chọn câu hợp lý hơn.

> [!TIP] Mẹo giải mã CTC
> Luôn gộp ký tự lặp trước, xóa ký tự trống sau. Đảo thứ tự hai bước sẽ làm mất các chữ lặp thật như "ll" trong "hello".

### 6.4. Giới hạn của bộ phát hiện từ kích hoạt

Lĩnh vực này chưa có một thuật toán được thống nhất là tốt nhất. Các hướng đang dùng gồm RNN, mô hình attention để tập trung vào đoạn chứa từ kích hoạt, và huấn luyện với nhãn cân bằng hơn để tăng độ chính xác.

Thiết bị thật phải nghe theo luồng, chỉ biết quá khứ. Vì vậy RNN một chiều phù hợp hơn RNN hai chiều, vốn cần cả đoạn âm thanh mới tính được. Đây cũng là lý do nhãn 1 đặt sau từ kích hoạt: lúc đó mạng mới nghe đủ cả từ.

> [!WARNING] Cảnh báo về độ chính xác
> Khi nhãn 0 chiếm đa số, một mô hình luôn đoán 0 vẫn có accuracy cao mà không bao giờ kích hoạt. Hãy đếm riêng số lần bỏ sót và số lần kích hoạt nhầm.

> [!NOTE] Kéo dài nhãn 1
> Gán thêm nhiều nhãn 1 làm dữ liệu bớt lệch nhưng thường không cân bằng hẳn. Nếu khoảng này quá dài, mạng sẽ bị yêu cầu báo "có" khi từ kích hoạt đã qua lâu.

## 7. Ví dụ minh họa

Giả sử một nhóm nhỏ làm đèn bàn bật lên khi nghe cụm "đèn ơi".

**Bước 1: thu dữ liệu.** Nhóm thu nhiều đoạn có người nói "đèn ơi", nói từ khác và chỉ có tiếng ồn. Lý do: mạng phải học cả lúc nên kích hoạt lẫn lúc phải im. Một cách mở rộng dữ liệu là chèn các đoạn thu từ ngắn vào nhiều nền âm thanh khác nhau. Khi đó ta biết sẵn thời điểm từ kết thúc.

**Bước 2: trích đặc trưng.** Mỗi đoạn được đổi thành spectrogram, cho ra chuỗi $x^{\langle 1 \rangle}, x^{\langle 2 \rangle}, \dots, x^{\langle T_x \rangle}$. Lý do: thông tin về tần số giúp phân biệt các âm rõ hơn dạng sóng thô.

**Bước 3: gán nhãn.** Xét một đoạn rút gọn gồm 10 bước, trong đó "đèn ơi" kết thúc ở bước 4. Nếu chỉ gán một nhãn 1:

$$y = [0,0,0,0,1,0,0,0,0,0]$$

Tỷ lệ số 0 trên số 1 là 9 : 1. Nếu kéo dài nhãn 1 thành 3 bước:

$$y = [0,0,0,0,1,1,1,0,0,0]$$

Tỷ lệ còn 7 : 3. Lý do: mạng nhận nhiều tín hiệu "có" hơn trong quá trình học.

**Bước 4: huấn luyện.** RNN một chiều xuất một xác suất ở mỗi bước, qua hàm sigmoid. Mất mát là cross-entropy trung bình trên các bước.

**Bước 5: chạy thật.** Đèn bật khi xác suất vượt một ngưỡng. Sau đó hệ thống bỏ qua các tín hiệu trong một khoảng ngắn, để một lần gọi không bật đèn nhiều lần. Ngưỡng thấp làm đèn dễ bật nhầm, ngưỡng cao làm đèn dễ bỏ sót.

## 8. Thực hành

**Đề bài.**

1. Giải mã chuỗi CTC `bb_oo_o__kk`.
2. Một đoạn có $T_y = 20$ bước, đánh số từ 1. Từ kích hoạt kết thúc ở bước 4 và bước 13. Mỗi lần, gán nhãn 1 cho 3 bước ngay sau điểm kết thúc. Liệt kê các bước có nhãn 1 và tính tỷ lệ số 0 trên số 1.
3. Một mô hình luôn đoán 0 đạt accuracy theo bước là bao nhiêu trên nhãn ở câu 2?
4. Viết hai hàm Python: một hàm gộp đầu ra CTC, một hàm tạo nhãn.

- [ ] Đã gộp ký tự lặp trước khi xóa ký tự trống.
- [ ] Đã bắt đầu nhãn 1 từ bước ngay sau điểm kết thúc.
- [ ] Đã kiểm tra hàm không vượt quá độ dài chuỗi.
- [ ] Đã giải thích vì sao accuracy ở câu 3 gây hiểu nhầm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Gộp thành `b_o_o_k`, xóa ký tự trống được "book".
2. Nhãn 1 ở các bước 5, 6, 7, 14, 15, 16. Có 6 số 1 và 14 số 0, tỷ lệ là 7 : 3.
3. Mô hình đúng 14 trên 20 bước, tức 70%, dù không phát hiện được lần gọi nào.
4. Mã tham khảo, trong đó vị trí trong danh sách Python bắt đầu từ 0:

```python
def ctc_collapse(seq, blank="_"):
    out = []
    prev = None
    for ch in seq:
        if ch != prev and ch != blank:
            out.append(ch)
        prev = ch
    return "".join(out)

def make_labels(Ty, end_steps, width):
    y = [0] * Ty
    for end in end_steps:  # end đánh số từ 1
        for i in range(end, min(end + width, Ty)):
            y[i] = 1
    return y

print(ctc_collapse("bb_oo_o__kk"))
print(make_labels(20, [4, 13], 3))
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm ký tự trống với dấu cách** — ký tự trống `_` chỉ phục vụ CTC và bị xóa khi giải mã, còn dấu cách là ký tự thật của câu.
- **Nhầm spectrogram với dạng sóng** — trục dọc của dạng sóng là áp suất không khí, trục dọc của spectrogram là tần số.
- **Nhầm phát hiện từ kích hoạt với nhận dạng tiếng nói đầy đủ** — bộ phát hiện chỉ trả lời "vừa nghe từ đặc biệt chưa", không chép lại toàn bộ câu.
- **Nhầm thời điểm gán nhãn 1** — nhãn 1 bắt đầu ngay sau khi từ kích hoạt được nói xong, không phải lúc từ mới bắt đầu.

## 10. Giải thích bằng lời của bạn

1. Spectrogram cho bạn thấy điều gì mà dạng sóng khó cho thấy?
2. Hãy giải thích cho một người bạn vì sao CTC cần ký tự trống.
3. Khi nào bạn sẽ thử mô hình attention, khi nào thử CTC?
4. Với một thiết bị trong nhà bạn, từ kích hoạt nào dễ bị nhận nhầm và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một spectrogram, màu sắc tại một điểm biểu thị điều gì?

A. Năng lượng của một tần số tại một thời điểm  
B. Áp suất không khí trung bình của cả đoạn ghi âm  
C. Số ký tự mà người nói phát ra trong mỗi giây  
D. Xác suất từ kích hoạt đã xuất hiện trước thời điểm đó  

**Đáp án:** A. **Giải thích:** Trục ngang là thời gian, trục dọc là tần số, màu cho biết năng lượng. B nhầm với đại lượng của dạng sóng, C không được spectrogram đo, D là đầu ra của bộ phát hiện chứ không phải của bước tiền xử lý.

### Câu 2

Áp dụng quy tắc CTC với `_` là ký tự trống, chuỗi `mm_eee_e_ttt` được giải mã thành gì?

A. met  
B. meet  
C. mmeeeettt  
D. meeet  

**Đáp án:** B. **Giải thích:** Gộp ký tự lặp được `m_e_e_t`, xóa ký tự trống được "meet". A gộp cả hai chữ "e" bị ngăn cách, C chỉ xóa ký tự trống mà không gộp, D không gộp đúng nhóm ba chữ "e".

### Câu 3

Cách tiếp cận học sâu đầu-cuối cho nhận dạng tiếng nói khác cách truyền thống ở điểm nào?

A. Nó bắt buộc phải có chuyên gia định nghĩa bộ âm vị trước khi huấn luyện  
B. Nó chỉ làm việc với dạng sóng và không cho phép dùng spectrogram  
C. Nó ánh xạ từ âm thanh sang văn bản mà không cần bước nhận ra âm vị  
D. Nó cần ít dữ liệu hơn nên đặc biệt hợp với các tập rất nhỏ  

**Đáp án:** C. **Giải thích:** Mạng học thẳng quan hệ giữa âm thanh và chữ. A mô tả cách truyền thống, B sai vì spectrogram vẫn được dùng làm đầu vào, D sai vì cách đầu-cuối thường cần nhiều dữ liệu.

### Câu 4

Những phát biểu nào về CTC là đúng? (chọn nhiều)

A. CTC cho phép số ký tự văn bản nhỏ hơn nhiều so với số bước đầu vào  
B. Ký tự trống của CTC được giữ lại thành dấu cách trong văn bản cuối  
C. Hai ký tự giống nhau bị ký tự trống ngăn cách sẽ không bị gộp  
D. CTC đòi hỏi dữ liệu huấn luyện ghi rõ mỗi chữ nằm ở khung nào  

**Đáp án:** A, C. **Giải thích:** CTC được thiết kế cho đầu vào dài hơn nhiều so với đầu ra, và ký tự trống giữ được chữ lặp. B sai vì ký tự trống bị xóa. D sai vì CTC cộng xác suất qua mọi cách căn chỉnh.

### Câu 5

Đúng hay sai: Trong bài toán phát hiện từ kích hoạt, gán nhãn 1 cho nhiều bước liên tiếp sau từ kích hoạt sẽ làm tỷ lệ số 0 trên số 1 tăng lên.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thêm nhãn 1 làm số nhãn 1 tăng và số nhãn 0 giảm, nên tỷ lệ số 0 trên số 1 giảm.

### Câu 6

Một chuỗi nhãn dài 50 bước, ban đầu toàn 0. Từ kích hoạt xuất hiện 2 lần, sau mỗi lần gán 1 cho 5 bước liên tiếp, hai khoảng không chồng nhau và đều nằm trong chuỗi. Tỷ lệ số 0 trên số 1 là bao nhiêu?

A. 9 : 1  
B. 5 : 1  
C. 24 : 1  
D. 4 : 1  

**Đáp án:** D. **Giải thích:** Số nhãn 1 là 2 × 5 = 10, số nhãn 0 là 50 − 10 = 40, tỷ lệ 4 : 1. A ứng với trường hợp chỉ có một khoảng, B lấy tổng số bước chia cho số nhãn 1, C ứng với mỗi lần chỉ gán một nhãn 1.

### Câu 7

Giả sử một công ty huấn luyện bộ phát hiện từ kích hoạt và thấy accuracy theo từng bước rất cao, nhưng thiết bị gần như không bao giờ được đánh thức. Hãy nêu nguyên nhân có khả năng nhất và một cách khắc phục.

**Đáp án:** Nhiều khả năng nhãn 0 chiếm đa số nên mô hình gần như luôn đoán 0 mà accuracy vẫn cao. Có thể gán nhãn 1 cho một khoảng ngắn sau mỗi từ kích hoạt để bớt lệch, đồng thời đánh giá bằng số lần bỏ sót và số lần kích hoạt nhầm.

### Câu 8

Nhóm nào sau đây ghép đúng thiết bị hoặc trợ lý với từ kích hoạt của nó?

A. Amazon Echo với "Okay Google", Google Home với "Alexa"  
B. Apple Siri với "Hey Siri", Baidu DuerOS với "xiaodunihao"  
C. Apple Siri với "xiaodunihao", Baidu DuerOS với "Hey Siri"  
D. Google Home với "Hey Siri", Amazon Echo với "xiaodunihao"  

**Đáp án:** B. **Giải thích:** Siri dùng "Hey Siri" và DuerOS dùng "xiaodunihao". Amazon Echo dùng "Alexa", Google Home dùng "Okay Google", nên A, C, D đều ghép sai.

## 12. Tóm tắt kiến thức

- Âm thanh là dao động áp suất không khí theo thời gian; spectrogram biểu diễn nó theo thời gian, tần số và năng lượng.
- Học đầu-cuối thay cho hệ thống dựa trên âm vị nhờ dữ liệu lớn hơn và thuật toán tốt hơn.
- Theo tài liệu khóa học, 300 giờ dữ liệu là nhỏ, 3.000 giờ là hợp lý, còn hệ thống thương mại dùng hơn 10.000 giờ, có hệ thống trên 100.000 giờ.
- Hai hướng chính là mô hình attention và CTC; CTC gộp ký tự lặp không bị ngăn cách rồi xóa ký tự trống.
- Bộ phát hiện từ kích hoạt gán nhãn 1 ngay sau từ đặc biệt và có thể kéo dài nhãn 1 để giảm mất cân bằng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Deep Learning Specialization (DeepLearning.AI), khóa Sequence Models, phần Speech Recognition - Audio Data.
- Nên tự đọc thêm: Connectionist Temporal Classification; Deep Speech; Short-Time Fourier Transform và mel spectrogram; keyword spotting; thuật toán forward-backward cho CTC.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Seq2seq, attention và tiếng nói](./05-on-tap-seq2seq-attention-va-tieng-noi.md), nơi bạn luyện lại beam search, BLEU, attention và CTC trong cùng một lượt để thấy chúng liên hệ với nhau ra sao.
