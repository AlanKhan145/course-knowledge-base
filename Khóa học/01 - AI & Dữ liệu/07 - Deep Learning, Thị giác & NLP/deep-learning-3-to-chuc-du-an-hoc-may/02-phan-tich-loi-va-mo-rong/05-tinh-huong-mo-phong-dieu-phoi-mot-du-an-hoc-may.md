---
id: "dl3--09"
title: "Tình huống mô phỏng: điều phối một dự án học máy"
description: "Sau bài này bạn ra được chuỗi quyết định cho một dự án phát hiện chim, từ chọn chỉ số, chia dữ liệu đến phân tích lỗi, xử lý lệch phân phối và học chuyển giao."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "phan-tich-loi", "data-mismatch", "hoc-chuyen-giao"]
objectives:
  - "Lựa chọn chỉ số đánh giá và cách chia train, training-dev, dev, test cho một bài toán có hai nguồn dữ liệu"
  - "Tính các khoảng chênh lệch lỗi để xác định bias, variance hay lệch phân phối là vấn đề chính"
  - "Vận dụng phân tích lỗi để ước tính mức cải thiện tối đa và xếp thứ tự công việc"
  - "Giải thích khi nào nên thu thêm dữ liệu, tổng hợp dữ liệu hoặc dùng học chuyển giao"
prerequisites:
  - "Bài trước: Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov"
assessment: true
---

# Tình huống mô phỏng: điều phối một dự án học máy

> [!SUMMARY] Tóm tắt nhanh
> Bạn đóng vai người điều phối một dự án phát hiện chim trên ảnh và phải quyết định từng bước nên làm gì tiếp theo. Bài này ghép các công cụ rời rạc thành một quy trình, để công sức của nhóm không đổ vào hướng ít tác dụng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Biết từng kỹ thuật chưa đủ để chạy một dự án học máy. Cái khó là chọn đúng kỹ thuật vào đúng lúc, khi thời gian và người đều có hạn. Bài này đặt bạn vào một công ty giả định đang làm hệ thống phát hiện chim trên ảnh camera. Mỗi bước gồm một câu hỏi, các phương án và lý do chọn. Đây là bài tổng hợp của khóa, nằm ngay trước bài ôn tập mô-đun.

## 2. Mục tiêu học tập

- [ ] Lựa chọn chỉ số đánh giá và cách chia train, training-dev, dev, test cho một bài toán có hai nguồn dữ liệu.
- [ ] Tính các khoảng chênh lệch lỗi để xác định bias, variance hay lệch phân phối là vấn đề chính.
- [ ] Vận dụng phân tích lỗi để ước tính mức cải thiện tối đa và xếp thứ tự công việc.
- [ ] Giải thích khi nào nên thu thêm dữ liệu, tổng hợp dữ liệu hoặc dùng học chuyển giao.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov](./04-hoc-sau-end-to-end-va-loi-khuyen-tu-ruslan.md).

Hai khái niệm cần nhớ:

- **Dev set** (tập phát triển) và **test set** (tập kiểm tra) phải cùng phân phối, và phải giống dữ liệu mà hệ thống sẽ gặp khi dùng thật.
- **Human-level error** (lỗi cấp độ con người) thường được dùng làm mốc ước lượng cho mức lỗi thấp nhất có thể đạt.

## 4. Thử đoán trước

1. Bạn có rất nhiều ảnh chim tải từ web và ít ảnh từ camera của khách hàng. Ảnh nào nên vào dev set?
2. Mô hình sai 2% trên train và 10% trên dev. Đã đủ để kết luận là variance cao chưa?
3. Một đồng nghiệp muốn dành vài tuần xử lý ảnh mờ. Bạn cần biết gì trước khi đồng ý?

## 5. Kiến thức cốt lõi

### 5.1. Bối cảnh và bản đồ quyết định

Giả sử công ty Vườn Xanh bán hệ thống camera cho các vườn cây ăn quả. Camera chụp ảnh định kỳ. Nếu trong ảnh có chim, hệ thống bật thiết bị xua chim. Đầu vào là một ảnh $x$, đầu ra $y = 1$ nếu có chim và $y = 0$ nếu không.

Nhóm có hai nguồn ảnh, đều đã gán nhãn:

- 10.000 ảnh từ camera đặt tại vườn: góc rộng, chim thường nhỏ, hay bị lá che.
- 200.000 ảnh từ web: chim to, rõ, chụp đẹp, kèm nhiều ảnh không có chim.

Mọi con số của Vườn Xanh trong bài đều là số giả định để tập ra quyết định.

```mermaid
flowchart TD
    A["Chọn chỉ số"] --> B["Chia tập dữ liệu"]
    B --> C["Dựng nhanh hệ thống đầu tiên"]
    C --> D["Chẩn đoán bias, variance, lệch phân phối"]
    D --> E["Phân tích lỗi"]
    E --> F["Thu thêm hoặc tổng hợp dữ liệu"]
    F --> G["Tinh chỉnh học chuyển giao"]
    G --> D
```

Mũi tên quay lại cho thấy đây là vòng lặp. Sau mỗi thay đổi, bạn chẩn đoán lại vì vấn đề lớn nhất có thể đã khác.

### 5.2. Quyết định 1: đo thành công bằng gì?

**Câu hỏi:** nhóm báo cáo độ chính xác, thời gian xử lý, số lần bỏ sót chim và số lần báo động nhầm. Chọn mô hình theo số nào?

Nếu theo dõi cả bốn số mà không có quy tắc, mô hình A hơn ở số này, mô hình B hơn ở số kia, và cuộc họp không kết thúc được. Khách hàng cho biết bỏ sót chim gây hại hơn báo nhầm. Vì vậy nhóm chọn:

- Một **optimizing metric** (chỉ số tối ưu): **recall** (độ phủ), tức tỷ lệ ảnh có chim được phát hiện.
- Hai **satisficing metric** (chỉ số chỉ cần đạt ngưỡng): **precision** (độ chính xác của cảnh báo) ít nhất 90%, và thời gian xử lý một ảnh không quá 200 ms.

Với TP là số cảnh báo đúng, FP là số báo nhầm và FN là số lần bỏ sót:

$$\text{Recall} = \frac{TP}{TP + FN}, \qquad \text{Precision} = \frac{TP}{TP + FP}$$

Vì sao không chỉ tối đa recall? Một mô hình luôn đoán "có chim" đạt recall 100% nhưng bật thiết bị liên tục. Ngưỡng precision chặn lời giải vô dụng đó. Nhóm vẫn ghi thêm **error rate** (tỷ lệ ảnh phân loại sai) để chẩn đoán ở các bước sau.

### 5.3. Quyết định 2: chia dữ liệu thế nào?

**Câu hỏi:** trộn 210.000 ảnh rồi chia ngẫu nhiên, hay giữ dev và test chỉ gồm ảnh camera?

| Tiêu chí | Trộn rồi chia ngẫu nhiên | Dev, test chỉ từ camera |
|---|---|---|
| Train | 205.000 ảnh trộn | 200.000 web và 5.000 camera |
| Dev và test | Mỗi tập 2.500 ảnh, đa số từ web | Mỗi tập 2.500 ảnh camera |
| Cùng phân phối với train | Có | Không |
| Đo đúng mục tiêu | Không | Có |

Nếu trộn, ảnh camera chỉ chiếm $10.000 / 210.000 \approx 4{,}8\%$. Dev set 2.500 ảnh khi đó trung bình chỉ có khoảng 119 ảnh camera (tính tay). Nhóm sẽ tối ưu cho ảnh web, không phải cho vườn cây.

**Chọn phương án thứ hai.** Dev set là cái đích để cả nhóm nhắm vào, nên đích phải đặt đúng chỗ. Cái giá là train lệch phân phối so với dev. Vì thế nhóm tách thêm một **training-dev set**: lấy ngẫu nhiên 5.000 ảnh từ 205.000 ảnh train và không dùng để huấn luyện. Train còn 200.000 ảnh.

### 5.4. Quyết định 3: xây gì đầu tiên, rồi chẩn đoán

**Câu hỏi:** thiết kế ngay một hệ thống nhiều tầng chuyên cho chim nhỏ, hay làm một bản đơn giản trước?

Nhóm chọn làm bản đơn giản: lấy một mạng đã huấn luyện trên tập ảnh lớn, thay lớp đầu ra, huấn luyện lớp mới. Lý do là chưa ai biết hệ thống sẽ sai ở đâu. Có bản chạy được thì mới đo được.

Kết quả đầu tiên (số giả định):

| Mốc | Error rate | Khoảng chênh | Ý nghĩa |
|---|---|---|---|
| Con người | 1% | chưa có | Mốc so sánh |
| Train | 2% | 1 điểm | Bias tránh được |
| Training-dev | 2,5% | 0,5 điểm | Variance |
| Dev | 10% | 7,5 điểm | Data mismatch |

Khoảng lớn nhất nằm giữa training-dev và dev. Mô hình xử lý tốt ảnh mới cùng loại với ảnh đã học, nhưng kém trên ảnh camera. Đây là **data mismatch** (lệch phân phối dữ liệu). Nếu chỉ nhìn 2% và 10%, nhóm dễ kết luận nhầm là variance rồi đi thêm regularization.

### 5.5. Quyết định 4: phân tích lỗi

**Câu hỏi:** ảnh camera khó ở điểm nào?

**Error analysis** (phân tích lỗi) là xem thủ công các mẫu bị sai rồi đếm theo loại. Nhóm lấy 100 ảnh dev bị sai, lập bảng. Một ảnh có thể thuộc nhiều loại, nên tổng có thể vượt 100.

| Loại lỗi | Số ảnh trong 100 | Mức giảm lỗi dev tối đa |
|---|---|---|
| Chim nhỏ hoặc ở xa | 45 | 4,5 điểm |
| Ảnh mờ do gió, mưa | 30 | 3 điểm |
| Lá, quả bị nhầm là chim | 15 | 1,5 điểm |
| Nhãn sai | 6 | 0,6 điểm |

Cột cuối là **trần cải thiện**: tỷ lệ của loại lỗi nhân với error rate 10%. Đó là mức tốt nhất nếu sửa được toàn bộ loại đó, không phải mức chắc chắn đạt được.

**Chọn:** ưu tiên chim nhỏ, sau đó đến ảnh mờ. Nhãn sai chưa cần làm ngay vì chỉ chiếm 0,6 trong 10 điểm. Nếu nhóm đủ người, một nhánh có thể làm ảnh mờ song song.

### 5.6. Quyết định 5: thu thêm và tổng hợp dữ liệu

**Câu hỏi:** làm sao để train có nhiều ảnh giống camera hơn?

1. **Thu thêm ảnh camera** có chim ở xa, chụp trong gió và mưa, rồi gán nhãn. Đây là dữ liệu sát thực tế nhất.
2. **Artificial data synthesis** (tổng hợp dữ liệu nhân tạo) khi ảnh thật không đủ: thu nhỏ ảnh chim đã tách nền, dán lên ảnh nền vườn, thêm nhòe chuyển động.
3. **Không chuyển ảnh dev hay test sang train.** Làm vậy thì thước đo mất tác dụng.

Ảnh thu thêm và ảnh tổng hợp đi vào train. Dev và test giữ nguyên để so sánh được trước và sau.

### 5.7. Quyết định 6: tinh chỉnh học chuyển giao

**Câu hỏi:** nên giữ nguyên các lớp đã học sẵn hay huấn luyện lại thêm?

**Transfer learning** (học chuyển giao) dùng đặc trưng học từ bài toán A cho bài toán B. Ở đây A là phân loại ảnh tổng quát và B là phát hiện chim. Hai bài cùng đầu vào là ảnh, A có nhiều dữ liệu hơn, và các đặc trưng như cạnh, hình khối đều có ích.

Bản đầu tiên chỉ huấn luyện lớp cuối. Nay nhóm đã có hàng trăm nghìn ảnh, nên thử **fine-tuning** (tinh chỉnh): mở thêm các lớp phía sau, hoặc cả mạng, với learning rate nhỏ. Nhóm giữ thay đổi nếu dev set cho thấy tốt hơn và hai ngưỡng precision, thời gian vẫn đạt.

## 6. Giải thích chi tiết

### Vì sao thứ tự các quyết định quan trọng

Chỉ số và dev set quyết định mọi phép so sánh về sau. Nếu chọn sai, kết quả phân tích lỗi cũng chỉ sai theo. Chẩn đoán bias, variance và mismatch cho biết **nhóm vấn đề** nào lớn. Phân tích lỗi cho biết **việc cụ thể** nào nên làm trong nhóm đó.

> [!TIP] Đổi đích khi cần
> Mục tiêu đầu tiên không cần hoàn hảo. Nếu mô hình đứng đầu trên dev lại làm khách hàng không hài lòng, hãy sửa chỉ số hoặc dev, test, rồi báo cho cả nhóm.

### Khi nào sửa nhãn sai

Lỗi nhãn ngẫu nhiên, số lượng ít trong train thường không gây hại nhiều. Lỗi có hệ thống thì phải sửa. Ví dụ minh họa: người gán nhãn luôn ghi "không có chim" khi chim chỉ lộ một phần, mô hình sẽ học đúng thói quen đó.

Với dev và test, hãy xem tỷ trọng. Giả sử về sau error rate dev còn 2%, trong đó 0,6 điểm do nhãn sai. Khi đó nhãn sai chiếm 30% số lỗi và làm việc so sánh mô hình kém tin cậy. Lúc này nên sửa, áp dụng cùng một quy trình cho cả dev lẫn test, và rà cả một phần mẫu mô hình đoán đúng.

### Giới hạn của tổng hợp dữ liệu

Giả sử nhóm chỉ có 20 ảnh chim tách nền và dán chúng lặp lại lên hàng chục nghìn ảnh nền. Mắt người thấy ảnh đa dạng, nhưng mô hình có thể chỉ học 20 con chim đó.

> [!WARNING] Overfit dữ liệu tổng hợp
> Cả đối tượng lẫn nền đều phải đủ đa dạng. Một nguồn nhỏ bị lặp nhiều lần dễ khiến mô hình học thuộc nguồn đó.

### Khi dev tốt mà test kém

Nếu sau nhiều vòng cải tiến, lỗi dev thấp hơn hẳn lỗi test, nhiều khả năng nhóm đã overfit dev set. Cách xử lý là tăng kích thước dev. Đừng phân tích lỗi trên test, vì test phải còn là phép đo độc lập.

### Vì sao không làm end-to-end từ ảnh đến lệnh xua chim

Nhóm có thể nghĩ đến mạng nhận ảnh và xuất thẳng lịch bật thiết bị. Muốn vậy cần rất nhiều cặp ảnh và hành động đúng, thứ Vườn Xanh chưa có. Tách thành hai phần, mô hình phát hiện chim và luật điều khiển viết tay, dễ thu dữ liệu và dễ tìm lỗi hơn.

> [!NOTE] Về đa tác vụ
> Nếu sau này khách hàng muốn phát hiện cả sóc và người, **multi-task learning** (học đa tác vụ) là một lựa chọn: một mạng, nhiều đầu ra nhị phân, dùng chung đặc trưng. Khi chỉ cần biết có chim hay không thì chưa cần.

## 7. Ví dụ minh họa

**Tình huống.** Sau vòng cải tiến đầu, Vườn Xanh đo được (số giả định): train 2%, training-dev 2,4%, dev 6%, mốc con người vẫn 1%. Trong 100 ảnh dev bị sai có 40 ảnh chim nhỏ, 35 ảnh chụp lúc chạng vạng và 8 ảnh nhãn sai. Nên làm gì tiếp?

**Bước 1: tính các khoảng chênh.**

- Bias tránh được: $2 - 1 = 1$ điểm.
- Variance: $2{,}4 - 2 = 0{,}4$ điểm.
- Data mismatch: $6 - 2{,}4 = 3{,}6$ điểm.

Mismatch đã giảm từ 7,5 xuống 3,6 điểm nhưng vẫn lớn nhất. Vì vậy tiếp tục tập trung vào nó.

**Bước 2: tính trần cải thiện.**

- Chim nhỏ: $0{,}40 \times 6 = 2{,}4$ điểm.
- Chạng vạng: $0{,}35 \times 6 = 2{,}1$ điểm.
- Nhãn sai: $0{,}08 \times 6 = 0{,}48$ điểm.

**Bước 3: ra quyết định.** Chim nhỏ vẫn có trần cao, nhưng nhóm đã làm một vòng nên cần hỏi còn cách nào mới, chẳng hạn chia ảnh thành các ô để chim không bị thu quá nhỏ (nhớ kiểm tra ngưỡng thời gian). Chạng vạng là loại mới nổi lên với trần gần bằng, lại có hướng làm rõ ràng: thu thêm ảnh camera lúc chiều tối. Phân công hai việc này là hợp lý. Nhãn sai nên được ghi nhận và theo dõi, vì tỷ trọng sẽ tăng khi các lỗi khác giảm.

**Bước 4: đo lại.** Huấn luyện lại, kiểm tra recall cùng hai ngưỡng, rồi lặp lại từ bước 1.

Đoạn mã nhỏ giúp tính nhanh các khoảng chênh:

```python
human, train, train_dev, dev = 1.0, 2.0, 2.4, 6.0

gaps = {
    "bias": train - human,
    "variance": train_dev - train,
    "mismatch": dev - train_dev,
}
largest = max(gaps, key=gaps.get)
print(largest, round(gaps[largest], 2))
```

## 8. Thực hành

**Đề bài.** Giả sử Vườn Xanh mở rộng sang khách hàng là các ao nuôi cá. Một mô hình mới có: mốc con người 1%, train 6%, training-dev 7%, dev 8%. Trong 200 ảnh dev bị sai có 80 ảnh có ánh phản chiếu trên mặt nước và 24 ảnh chụp ban đêm. Hãy đề xuất việc làm tiếp theo.

- [ ] Tính bias tránh được, variance và data mismatch.
- [ ] Tính trần cải thiện của hai loại lỗi.
- [ ] Chọn việc ưu tiên và nêu lý do.
- [ ] Nêu một việc chưa nên làm và giải thích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Khoảng chênh:** bias tránh được $6 - 1 = 5$ điểm, variance $7 - 6 = 1$ điểm, data mismatch $8 - 7 = 1$ điểm.

**Trần cải thiện:** phản chiếu $80/200 = 40\%$, tức tối đa $0{,}4 \times 8 = 3{,}2$ điểm. Ban đêm $24/200 = 12\%$, tức tối đa $0{,}96$ điểm.

**Ưu tiên:** giảm bias, vì mô hình còn kém ngay trên train. Có thể mở thêm lớp để fine-tune, dùng mạng lớn hơn hoặc huấn luyện lâu hơn. Đồng thời xem một số lỗi trên train để biết ảnh phản chiếu có bị sai ở đó không. Nếu có, xử lý phản chiếu cũng là một phần của việc giảm bias.

**Chưa nên làm:** đầu tư lớn để tổng hợp ảnh ban đêm. Trần chỉ khoảng 1 điểm, nhỏ hơn nhiều so với khoảng bias 5 điểm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm data mismatch với variance** — so train với training-dev trước. Chỉ khoảng này mới đo variance khi dev khác phân phối.
- **Nhầm trần cải thiện với mức cải thiện chắc chắn** — trần giả định sửa được mọi ảnh thuộc loại đó, thực tế thường đạt ít hơn.
- **Nhầm training-dev với dev** — training-dev lấy từ phân phối train, dev lấy từ phân phối cần phục vụ. Cả hai đều không dùng để huấn luyện.
- **Nhầm nhiều dữ liệu với đúng dữ liệu** — 200.000 ảnh web có ích cho huấn luyện, nhưng không cho biết hệ thống chạy ở vườn tốt đến đâu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao dev set của Vườn Xanh chỉ lấy ảnh camera dù ảnh web nhiều hơn rất nhiều?
2. Training-dev set giúp bạn trả lời được câu hỏi nào mà nếu thiếu nó thì không?
3. Bạn sẽ giải thích "trần cải thiện" cho một người quản lý không biết học máy ra sao?
4. Với một dự án bạn quan tâm, chỉ số tối ưu và chỉ số ngưỡng sẽ là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một hệ thống phát hiện chim cần bỏ sót ít nhất có thể, nhưng cảnh báo phải đúng ít nhất 90%. Cách đặt chỉ số nào phù hợp?

A. Tối đa precision, đặt recall ít nhất 90%  
B. Tối đa recall, đặt precision ít nhất 90%  
C. Tối đa recall, không đặt thêm ngưỡng nào  
D. Chọn mô hình có error rate trên train thấp nhất  

**Đáp án:** B. **Giải thích:** recall đo khả năng ít bỏ sót nên được tối ưu, precision chỉ cần đạt ngưỡng. A đảo ngược hai vai trò. C cho phép mô hình luôn báo có chim. D không đo trên dữ liệu mới và không phản ánh yêu cầu.

### Câu 2

Giả sử bạn có 200.000 ảnh web và 10.000 ảnh camera, hệ thống sẽ chạy trên camera. Cách chia nào hợp lý nhất?

A. Trộn toàn bộ ảnh rồi chia ngẫu nhiên thành train, dev và test  
B. Train bằng ảnh camera, còn dev và test lấy hoàn toàn từ ảnh web  
C. Dev và test lấy từ camera, ảnh camera còn lại cùng ảnh web vào train  
D. Dev lấy từ camera, test lấy từ web để kiểm tra khả năng tổng quát  

**Đáp án:** C. **Giải thích:** dev và test phải giống dữ liệu dùng thật, train được phép khác để có nhiều dữ liệu. A làm dev chủ yếu là ảnh web. B đặt đích sai chỗ. D khiến dev và test khác phân phối.

### Câu 3

Một mô hình có lỗi con người 1%, train 1,5%, training-dev 8%, dev 9%. Vấn đề lớn nhất là gì?

A. Variance cao  
B. Bias tránh được cao  
C. Data mismatch giữa train và dev  
D. Overfit trên dev set  

**Đáp án:** A. **Giải thích:** khoảng train đến training-dev là 6,5 điểm, lớn hơn bias 0,5 điểm và mismatch 1 điểm. Overfit dev cần so sánh dev với test, mà đề không cho lỗi test.

### Câu 4

Error rate trên dev là 10%. Trong 100 ảnh bị sai có 50 ảnh chim nhỏ và 5 ảnh nhãn sai. Những nhận định nào đúng? (chọn nhiều)

A. Sửa hết lỗi chim nhỏ giảm được tối đa 5 điểm  
B. Sửa hết lỗi chim nhỏ chắc chắn đưa error rate về 5%  
C. Sửa hết nhãn sai giảm được tối đa 0,5 điểm  
D. Chim nhỏ đáng ưu tiên hơn nhãn sai ở thời điểm này  

**Đáp án:** A, C, D. **Giải thích:** trần cải thiện bằng tỷ lệ loại lỗi nhân với 10%, nên là 5 và 0,5 điểm, và chim nhỏ có trần cao hơn nhiều. B sai vì trần là mức tối đa, không phải kết quả bảo đảm.

### Câu 5

Đúng hay sai: Khi train và dev khác phân phối, chỉ cần thấy lỗi dev cao hơn lỗi train nhiều là kết luận được mô hình có variance cao.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** khoảng chênh đó trộn hai nguyên nhân là dữ liệu chưa thấy và phân phối khác. Cần training-dev set để tách variance khỏi data mismatch.

### Câu 6

Giả sử nhóm chỉ có 20 ảnh chim tách nền và muốn tạo hàng chục nghìn ảnh tổng hợp. Rủi ro chính là gì?

A. Dev set tự động đổi sang phân phối của ảnh tổng hợp  
B. Mô hình mất khả năng dùng trọng số đã huấn luyện sẵn  
C. Ảnh tổng hợp không thể gán nhãn một cách tự động  
D. Mô hình có thể học thuộc 20 con chim được lặp lại  

**Đáp án:** D. **Giải thích:** đối tượng ít đa dạng bị lặp nhiều lần dẫn đến overfit. A sai vì dev không đổi khi thêm dữ liệu train. B không liên quan đến tổng hợp dữ liệu. C sai vì người tạo ảnh biết đã dán chim nên biết nhãn.

### Câu 7

Giả sử bạn chuyển một mạng phân loại ảnh tổng quát sang phát hiện chim và chỉ có rất ít ảnh cho bài toán mới. Bước đầu hợp lý là gì?

A. Khởi tạo lại toàn bộ trọng số rồi huấn luyện từ đầu  
B. Thay lớp đầu ra và chỉ huấn luyện lớp mới đó  
C. Giữ lớp đầu ra cũ và huấn luyện lại các lớp đầu tiên  
D. Huấn luyện toàn mạng với learning rate thật lớn  

**Đáp án:** B. **Giải thích:** dữ liệu ít thì nên giữ đặc trưng đã học và chỉ học lớp cuối. A bỏ hết kiến thức đã chuyển. C giữ đầu ra không hợp bài toán mới. D dễ phá các đặc trưng đã có và overfit.

### Câu 8

Câu tự luận ngắn: vì sao nên xây nhanh một hệ thống đơn giản trước khi thiết kế giải pháp phức tạp cho một bài toán mới?

**Đáp án:** Hệ thống đơn giản cho kết quả đo được sớm, từ đó phân tích bias, variance và lỗi để biết mô hình thật sự sai ở đâu. Nhờ vậy nhóm đầu tư vào vấn đề có tác động lớn thay vì vào phỏng đoán.

## 12. Tóm tắt kiến thức

- Chốt một chỉ số tối ưu kèm các ngưỡng phải đạt trước khi so sánh mô hình.
- Dev và test phải giống dữ liệu dùng thật; train có thể rộng hơn.
- Training-dev set tách variance khỏi data mismatch.
- Phân tích lỗi cho biết trần cải thiện của từng loại, giúp xếp thứ tự công việc.
- Thu thêm hoặc tổng hợp dữ liệu để train giống dev hơn, và giữ dữ liệu tổng hợp đa dạng.
- Dựng nhanh, đo, sửa, rồi đo lại; học chuyển giao là điểm xuất phát tốt khi có bài toán liên quan nhiều dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên tự đọc thêm: Machine Learning Yearning của Andrew Ng; chương về phương pháp luận thực hành trong sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm precision và recall, data mismatch, transfer learning, artificial data synthesis.

## 14. Bài học tiếp theo

Tiếp theo: [Ôn tập: Phân tích lỗi và mở rộng dữ liệu](./06-on-tap-phan-tich-loi-va-mo-rong-du-lieu.md). Bài ôn tập giúp bạn kiểm tra lại từng công cụ đã dùng trong tình huống này trước khi kết thúc khóa.
