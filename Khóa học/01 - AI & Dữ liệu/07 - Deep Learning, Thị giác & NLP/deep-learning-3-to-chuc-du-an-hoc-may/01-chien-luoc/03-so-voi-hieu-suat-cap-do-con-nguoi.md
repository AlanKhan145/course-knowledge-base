---
id: "dl3--03"
title: "So với hiệu suất cấp độ con người"
description: "Sau bài này, bạn dùng được lỗi của con người để ước tính lỗi Bayes và quyết định nên giảm độ chệch hay giảm phương sai."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "human-level-performance", "bayes-error", "bias-variance"]
objectives:
  - "Giải thích quan hệ giữa hiệu suất con người và lỗi Bayes, và vì sao tiến bộ thường chậm lại khi vượt con người"
  - "Tính độ chệch có thể tránh được và phương sai từ lỗi con người, lỗi train và lỗi dev"
  - "Lựa chọn mức lỗi con người phù hợp với mục đích phân tích hoặc triển khai"
  - "Vận dụng kết quả chẩn đoán để chọn kỹ thuật cải thiện mô hình"
prerequisites:
  - "Bài trước: Đặt mục tiêu: một chỉ số và tập dev, test"
assessment: true
---

# So với hiệu suất cấp độ con người

> [!SUMMARY] Tóm tắt nhanh
> Một con số lỗi train 8% chưa nói được là tốt hay dở. So nó với lỗi của con người sẽ cho biết mô hình còn cải thiện được bao nhiêu và nên sửa phần nào trước.

## 1. Tổng quan

Khi đã có chỉ số đánh giá và tập dev, test, câu hỏi tiếp theo là: kết quả hiện tại còn cách mức tốt nhất bao xa? Với nhiều nhiệm vụ, con người là thước đo thực tế nhất để trả lời. Bài này giới thiệu lỗi Bayes, lỗi ngang mức con người, độ chệch có thể tránh được và phương sai. Đây là mảnh cuối của phần chiến lược và mục tiêu, trước khi ôn tập.

## 2. Mục tiêu học tập

- [ ] Giải thích quan hệ giữa hiệu suất con người và lỗi Bayes, và vì sao tiến bộ thường chậm lại khi vượt con người.
- [ ] Tính độ chệch có thể tránh được và phương sai từ lỗi con người, lỗi train và lỗi dev.
- [ ] Lựa chọn mức lỗi con người phù hợp với mục đích phân tích hoặc triển khai.
- [ ] Vận dụng kết quả chẩn đoán để chọn kỹ thuật cải thiện mô hình.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Đặt mục tiêu: một chỉ số và tập dev, test](./02-dat-muc-tieu-mot-chi-so-va-tap-dev-test.md).

Hai điều cần nhớ:

- **Tập train** dùng để học tham số. **Tập dev** dùng để so sánh và chọn mô hình. **Tập test** dùng để đánh giá cuối cùng. Dev và test cho biết mô hình **tổng quát hóa** (làm tốt trên dữ liệu chưa thấy) đến đâu.
- **Tính trực giao** (orthogonalization): tách vấn đề thành các phần riêng, mỗi phần có công cụ chỉnh riêng. Độ chệch và phương sai là hai phần như vậy.

## 4. Thử đoán trước

1. Một bộ phân loại ảnh mèo có lỗi train 8%. Con số này tốt hay dở?
2. Có thuật toán nào đạt độ chính xác 100% khi phiên âm một đoạn ghi âm rất nhiễu không?
3. Một bác sĩ sai 1%, một hội đồng bác sĩ sai 0,5%. "Lỗi của con người" là con số nào?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao so với con người

**Human-level performance** (hiệu suất ngang mức con người) là mức độ làm tốt một nhiệm vụ của con người, được dùng làm mốc so sánh cho mô hình trong cùng nhiệm vụ đó. Ví dụ, một hệ thống đọc ảnh X-quang đạt mức này nếu phát hiện bệnh chính xác tương đương bác sĩ chuyên khoa. Một mô hình dịch đạt mức này nếu bản dịch chính xác và tự nhiên như của dịch giả chuyên nghiệp.

Có hai lý do khiến các nhóm ngày càng hay so sánh như vậy:

- **Học máy đã tiến bộ mạnh.** Nhờ deep learning, thuật toán đã cạnh tranh được với con người ở nhiều lĩnh vực.
- **Quy trình phát triển hiệu quả hơn.** Với việc con người làm được, xây hệ thống học máy thường dễ hơn, và việc so với con người là tự nhiên.

Đạt mức con người là một cột mốc quan trọng. Khi đạt hoặc vượt mức này, mô hình có cơ sở để được triển khai rộng, nhằm hỗ trợ hoặc thay thế con người trong đúng nhiệm vụ đó.

### 5.2. Đường tiến bộ và lỗi Bayes

Ở nhiều bài toán, độ chính xác theo thời gian đi qua ba giai đoạn:

| Giai đoạn | Vị trí so với con người | Tốc độ cải thiện |
|---|---|---|
| Đầu | Còn kém xa | Nhanh |
| Giữa | Gần đạt | Chậm lại |
| Sau | Đã vượt | Vẫn tăng nhưng chậm hơn |

Đường này dần tiệm cận một giới hạn gọi là **Bayes optimal error** (lỗi tối ưu Bayes, gọi tắt là lỗi Bayes). Đó là mức lỗi nhỏ nhất mà bất kỳ hệ thống nào có thể đạt khi ánh xạ từ đầu vào $x$ sang đầu ra $y$.

Lỗi Bayes thường lớn hơn 0 vì có những đầu vào không chứa đủ thông tin:

- Một số đoạn âm thanh nhiễu đến mức không thể nhận ra người nói đã nói gì.
- Một số ảnh mờ đến mức không thể xác định có mèo hay không.

Huấn luyện lâu đến đâu cũng không giúp thuật toán vượt qua lỗi Bayes. Một mô hình có thể cho lỗi thấp hơn mức này trên chính tập train vì đã ghi nhớ dữ liệu, nhưng đó là quá khớp.

### 5.3. Lỗi ngang mức con người

**Human-level error** (lỗi ngang mức con người) là tỷ lệ lỗi của con người khi làm một nhiệm vụ cụ thể. Ví dụ minh họa: nếu trung bình người nghe chép sai 5%, mốc con người cho bài toán nhận diện giọng nói đó là 5%. Nếu nhóm bác sĩ chẩn đoán ung thư từ ảnh sai 1%, mốc là 1%.

Cách đọc mốc này:

- Lỗi mô hình thấp hơn hoặc bằng mốc: mô hình đã đạt hiệu suất ngang mức con người.
- Lỗi mô hình cao hơn mốc: còn cần cải thiện.

Con người rất giỏi các việc nhận thức tự nhiên, nên mốc này thường không xa lỗi Bayes. Vì vậy nó được dùng làm **ước lượng thay thế** cho lỗi Bayes, vốn không đo trực tiếp được.

### 5.4. Độ chệch có thể tránh được và phương sai

Có hai loại lỗi chính:

- **Bias** (độ chệch): mô hình chưa học đủ tốt từ dữ liệu, chẳng hạn vì chưa đủ phức tạp để nắm quy luật.
- **Variance** (phương sai): mô hình làm tốt trên tập train nhưng không tổng quát hóa tốt, vì học quá chi tiết tập này.

**Avoidable bias** (độ chệch có thể tránh được) là phần lỗi train còn cao hơn lỗi Bayes:

$$\text{Avoidable bias} = \text{lỗi train} - \text{lỗi Bayes (ước lượng)}$$

$$\text{Variance} = \text{lỗi dev} - \text{lỗi train}$$

Nếu lỗi Bayes là 1%, lỗi train 8% và lỗi dev 10% thì avoidable bias là 7% và variance là 2%. Phần 1% còn lại không tránh được.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu có chỗ gọi variance là khoảng cách giữa lỗi train và lỗi "tập kiểm tra". Trong quy trình chẩn đoán này, tập cần so là tập dev. Tập test được giữ lại cho đánh giá cuối.

### 5.5. Quy trình chẩn đoán

```mermaid
flowchart TD
    A["Ước tính lỗi Bayes từ con người"] --> B["Đo lỗi train và lỗi dev"]
    B --> C["Tính avoidable bias và variance"]
    C --> D{"Khoảng cách nào lớn hơn"}
    D -->|"Avoidable bias"| E["Ưu tiên giảm độ chệch"]
    D -->|"Variance"| F["Ưu tiên giảm phương sai"]
    E --> G["Sửa mô hình rồi đo lại"]
    F --> G
    G --> B
```

Bước một, so lỗi train với lỗi Bayes. Bước hai, so lỗi dev với lỗi train. Khoảng cách lớn hơn thường là nơi còn nhiều dư địa hơn.

### 5.6. Công cụ cho từng hướng

| Giảm độ chệch | Giảm phương sai |
|---|---|
| Mạng lớn hơn: thêm lớp, thêm neuron | Thu thập thêm dữ liệu train |
| Huấn luyện lâu hơn, thêm epoch, giảm dần tốc độ học | **Regularization** (điều chuẩn): L2 phạt trọng số lớn |
| Thuật toán tối ưu tốt hơn: Momentum, RMSprop, Adam | **Dropout**: tắt ngẫu nhiên một số neuron khi train |
| Đổi kiến trúc phù hợp dữ liệu, như CNN hoặc RNN | **Data augmentation**: biến đổi dữ liệu để tạo mẫu mới |
| Chỉnh siêu tham số: số lớp, hàm kích hoạt, kích thước batch | Thử kiến trúc khác (CNN, RNN, Transformer) và chỉnh siêu tham số như tốc độ học, batch, số epoch |

Tóm lại: độ chệch cao thì làm mô hình mạnh hơn hoặc tối ưu tốt hơn. Phương sai cao thì giúp mô hình tổng quát hóa tốt hơn. Nếu nhãn train kém chất lượng, làm sạch dữ liệu cũng giúp lỗi train giảm.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu có chỗ xếp "nhiều dữ liệu hơn" vào cách giảm độ chệch. Thêm dữ liệu cùng loại chủ yếu giảm phương sai. Nó thường không giúp một mô hình vốn chưa khớp nổi tập train.

## 6. Giải thích chi tiết

### 6.1. Cùng một mô hình, hai kết luận

Xét bộ phân loại mèo có lỗi train 8% và lỗi dev 10%.

| Đại lượng | Trường hợp 1: ảnh rõ | Trường hợp 2: ảnh mờ, độ phân giải thấp |
|---|---|---|
| Lỗi con người | 1% | 7,5% |
| Avoidable bias | 7% | 0,5% |
| Variance | 2% | 2% |
| Ưu tiên | Giảm độ chệch | Giảm phương sai |

Ở trường hợp 1, mô hình còn kém con người rất xa ngay trên dữ liệu đã học. Nên thử mạng lớn hơn, train lâu hơn, cải thiện chất lượng dữ liệu train. Ở trường hợp 2, lỗi train đã sát mốc con người. Nên dùng regularization, thêm dữ liệu hoặc data augmentation.

Lỗi train và dev giống hệt nhau. Chỉ mốc so sánh thay đổi, và hướng đi thay đổi theo.

### 6.2. Chọn mức lỗi con người nào

Giả sử một bác sĩ sai 1% còn một hội đồng chuyên gia cùng thảo luận sai 0,5%.

- **Để ước tính lỗi Bayes**, chọn mức thấp nhất con người đạt được: 0,5%. Đã có người đạt 0,5% thì lỗi Bayes không thể cao hơn 0,5%. Nó có thể thấp hơn.
- **Để quyết định triển khai** với mục tiêu vượt một bác sĩ, có thể lấy 1% làm chuẩn.

> [!TIP] Mẹo
> Trước khi ghi một con số "lỗi con người", hãy ghi kèm nó đo trên ai và dùng để làm gì. Phân tích độ chệch dùng mức tốt nhất, không dùng mức trung bình của người bình thường.

### 6.3. Vì sao tiến bộ chậm lại

Lý do thứ nhất: con người thường đã gần lỗi Bayes, nhất là khi nhận diện hình ảnh, phiên âm giọng nói, đọc hiểu ngôn ngữ. Vượt con người rồi thì khoảng trống còn lại rất nhỏ.

Lý do thứ hai: khi mô hình còn kém con người, bạn có ba công cụ mạnh.

- Nhờ người gán nhãn thêm dữ liệu chất lượng cao.
- Phân tích lỗi thủ công: xem những mẫu mô hình sai mà người làm đúng, rồi tìm nguyên nhân.
- Phân tích bias và variance dựa trên mốc con người.

Khi mô hình đã vượt con người, cả ba đều yếu đi. Người khó cung cấp nhãn tốt hơn mô hình, khó giải thích đúng sai bằng trực giác, và mốc con người không còn chỉ ra lỗi Bayes nằm đâu.

> [!WARNING] Cảnh báo
> Ngay khi mới tiến gần mức con người, ước lượng lỗi Bayes đã trở nên nhạy. Chọn mốc quá cao dễ khiến bạn tưởng đã chạm giới hạn trong khi vẫn còn cải thiện được.

Vượt con người không có nghĩa là hết đường cải thiện. Chỉ là các cách đánh giá quen thuộc không còn chỉ hướng rõ ràng.

### 6.4. Nơi học máy đã vượt con người

Theo tài liệu khóa học, các ví dụ tiêu biểu là:

- Quảng cáo trực tuyến: dự đoán người dùng có nhấp vào quảng cáo không.
- Gợi ý sản phẩm: đề xuất phim, sách, hàng hóa chính xác hơn cả bạn bè.
- Dự đoán thời gian di chuyển.
- Dự đoán khả năng hoàn trả khoản vay, hỗ trợ quyết định duyệt vay.

Các bài toán này thường dùng **structured data** (dữ liệu có cấu trúc, dạng bảng), có lượng dữ liệu vượt xa những gì một người xem nổi, và không phải việc nhận thức tự nhiên.

**Computer vision** (thị giác máy tính), **speech recognition** (nhận diện giọng nói) và **natural language processing** (xử lý ngôn ngữ tự nhiên) khó vượt hơn, vì con người vốn rất giỏi các việc này. Khó không có nghĩa là không thể, và ngày càng nhiều bài toán được vượt qua.

Trong y tế, học máy đang tiến gần hoặc vượt con người ở chẩn đoán qua điện tâm đồ (ECG), nhận diện ung thư da và một số tác vụ X-quang cụ thể. Deep learning phân tích ảnh y tế rất chính xác và có thể học từ hàng triệu ca, nhiều hơn một bác sĩ gặp trong cả đời. Bác sĩ vẫn giữ vai trò quan trọng trong việc xác nhận và diễn giải kết quả.

### 6.5. Góc nhìn từ phần phỏng vấn

**ImageNet** là cuộc thi phân loại ảnh được ví như "World Cup của thị giác máy tính". Nhiều nhà nghiên cứu cố giảm tỷ lệ lỗi nhưng chưa ai thực sự biết con người làm tốt đến đâu. Việc thuật toán sau đó vượt con người đã gây bất ngờ lớn.

- Mô hình làm tốt hơn ở ảnh mờ, nhiễu mà người khó phân biệt, và ở chi tiết nhỏ, kết cấu mà người hay bỏ qua.
- Mô hình gặp khó với ảnh phải đọc hiểu chữ viết bên trong, hoặc ngữ cảnh cần suy luận từ kiến thức nền mà nó không có đủ dữ liệu.

Nhiều người từng nghi ngờ mạng nơ-ron khó mở rộng quy mô, nhưng thực tế deep learning hoạt động rất tốt ở quy mô lớn. Mạng đã train trên ImageNet còn dùng được làm **feature extractor** (bộ trích xuất đặc trưng) tổng quát, khiến **transfer learning** (học chuyển giao) trở nên mạnh mẽ. Ngược lại, **unsupervised learning** (học không giám sát) khi đó chưa đạt kỳ vọng và chưa có đột phá lớn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Nhận xét về học không giám sát phản ánh thời điểm phỏng vấn. Về sau, học tự giám sát, một hướng học từ dữ liệu không gán nhãn, đã đạt nhiều bước tiến lớn, rõ nhất ở các mô hình ngôn ngữ.

Phần phỏng vấn cũng phân biệt hai hướng. **Applied AI** (AI ứng dụng) cải tiến các thuật toán hiện có để chính xác hơn và dùng được trong thực tế. **AGI** (trí tuệ nhân tạo tổng quát) hướng đến AI biết suy nghĩ, học hỏi và tương tác như con người. Quan điểm được nêu là: tách riêng từng kỹ năng như nhận diện, lập kế hoạch, ngôn ngữ rồi ghép lại là cách không hiệu quả, giống thất bại trước đây của thị giác máy tính khi chia nhỏ bài toán. Nên phát triển một hệ thống toàn diện ngay từ đầu. Đây là một ý kiến, chưa phải kết luận đã được chứng minh.

## 7. Ví dụ minh họa

Tình huống: phân loại ảnh y tế. Hội đồng chuyên gia sai 0,5%, một bác sĩ sai 1%. Mục đích là chẩn đoán mô hình, nên lấy lỗi Bayes khoảng 0,5%.

**Mô hình A: lỗi train 0,6%, dev 0,8%.**

1. Avoidable bias = 0,6% − 0,5% = 0,1%.
2. Variance = 0,8% − 0,6% = 0,2%.
3. Kết luận: ưu tiên giảm phương sai, vì khoảng cách này lớn hơn.

**Mô hình B: lỗi train 0,7%, dev 0,8%** (ví dụ thêm, tính tay).

1. Với mốc 0,5%: avoidable bias 0,2%, variance 0,1%. Nên giảm độ chệch.
2. Với mốc sai là 0,7% (giả sử một người khác sai mức này): avoidable bias bằng 0. Bạn sẽ bỏ qua đúng phần đáng sửa nhất.

**Mô hình C: lỗi train 0,3%, dev 0,4%.**

1. Variance = 0,4% − 0,3% = 0,1%, tính được bình thường.
2. Lỗi train đã thấp hơn cả hội đồng. Lấy 0,5% trừ đi cho số âm, không còn nghĩa là "độ chệch còn lại".
3. Nếu lỗi Bayes thật là 0,1% thì còn 0,2% độ chệch tránh được.
4. Nếu lỗi Bayes thật là 0,3% thì gần như không còn độ chệch để giảm.
5. Nếu lỗi Bayes thật sát 0,5% thì lỗi train thấp hơn nó 0,2%, dấu hiệu quá khớp tập train.

Dữ kiện hiện có không phân biệt được các khả năng này. Không đủ thông tin để chọn giữa giảm độ chệch và giảm phương sai, nên việc cải thiện sẽ chậm lại.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu gắn mức "quá khớp 0,2%" với giả định lỗi Bayes là 0,1%. Với lỗi Bayes 0,1%, khoảng 0,2% đó là độ chệch còn tránh được. Nghi ngờ quá khớp 0,2% chỉ hợp lý khi lỗi Bayes gần 0,5%.

Đoạn mã sau gói lại cách tính, lỗi tính theo phần trăm:

```python
def chan_doan(loi_bayes, loi_train, loi_dev):
    variance = round(loi_dev - loi_train, 2)
    if loi_train < loi_bayes:
        return "Lỗi train thấp hơn mốc con người: chưa đo được độ chệch"
    bias = round(loi_train - loi_bayes, 2)
    if bias > variance:
        return "Ưu tiên giảm độ chệch"
    if variance > bias:
        return "Ưu tiên giảm phương sai"
    return "Hai khoảng cách bằng nhau: cần phân tích lỗi thêm"

print(chan_doan(0.5, 0.6, 0.8))
print(chan_doan(0.5, 0.3, 0.4))
```

## 8. Thực hành

**Đề bài.** Giả sử bạn xây mô hình đọc ảnh X-quang. Một bác sĩ sai 2,5%, một nhóm chuyên gia hội chẩn sai 1,5%. Có ba phiên bản mô hình:

| Phiên bản | Lỗi train | Lỗi dev |
|---|---|---|
| M1 | 6% | 6,8% |
| M2 | 1,9% | 4,4% |
| M3 | 1,2% | 1,6% |

- [ ] Chọn mốc ước lượng lỗi Bayes và giải thích.
- [ ] Tính avoidable bias và variance cho M1, M2, nêu hướng ưu tiên và hai kỹ thuật cụ thể cho mỗi phiên bản.
- [ ] Nêu điều kết luận được và chưa kết luận được về M3.
- [ ] Cho biết phân tích M2 sai ra sao nếu lấy mốc 2,5%.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **Mốc:** 1,5%, vì đây là mức tốt nhất con người đạt được, nên lỗi Bayes không cao hơn mức này.
- **M1:** avoidable bias = 6 − 1,5 = 4,5%; variance = 6,8 − 6 = 0,8%. Giảm độ chệch, ví dụ dùng mạng lớn hơn, train lâu hơn với Adam.
- **M2:** avoidable bias = 1,9 − 1,5 = 0,4%; variance = 4,4 − 1,9 = 2,5%. Giảm phương sai, ví dụ thêm dữ liệu train, dùng L2 hoặc dropout.
- **M3:** variance = 0,4%. Lỗi train và dev đã thấp hơn hoặc sát mức nhóm chuyên gia (train 1,2%, dev 1,6%). Chưa biết độ chệch còn lại vì không biết lỗi Bayes thấp hơn 1,5% bao nhiêu.
- **Nếu lấy 2,5% cho M2:** lỗi train 1,9% thấp hơn mốc, bạn tưởng không đo được độ chệch hoặc không còn gì để giảm. Thực tế vẫn còn ít nhất 0,4%. Mốc 2,5% chỉ hợp khi mục tiêu là so với một bác sĩ để triển khai.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lỗi con người với lỗi Bayes** — lỗi con người là con số đo được và là chặn trên thực tế. Lỗi Bayes là giới hạn lý thuyết, có thể thấp hơn.
- **Nhầm bias với avoidable bias** — lỗi train 8% không có nghĩa là giảm được cả 8%. Phải trừ đi lỗi Bayes.
- **Nhầm mốc phân tích với mốc triển khai** — ước lượng lỗi Bayes dùng nhóm tốt nhất; mục tiêu sản phẩm có thể chỉ cần vượt một chuyên gia.
- **Nhầm vượt con người với hết cải thiện được** — mô hình vẫn có thể tốt hơn, nhưng cần cách chẩn đoán khác ngoài mốc con người.

## 10. Giải thích bằng lời của bạn

1. Lỗi Bayes là gì, và vì sao nó thường lớn hơn 0?
2. Vì sao cùng lỗi train 8% và dev 10% lại có thể dẫn đến hai hướng cải thiện khác nhau?
3. Trong một bài toán bạn quan tâm, ai là "con người" nên dùng làm mốc, và vì sao?
4. Khi mô hình đã vượt con người, bạn mất những công cụ nào?

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng lỗi Bayes?

A. Tỷ lệ lỗi trung bình của những người làm cùng nhiệm vụ  
B. Mức lỗi thấp nhất mà một hệ thống bất kỳ có thể đạt  
C. Lỗi nhỏ nhất mà mô hình hiện tại đạt được trên tập train  
D. Chênh lệch giữa lỗi trên tập dev và lỗi trên tập train  

**Đáp án:** B. **Giải thích:** Lỗi Bayes là giới hạn của chính bài toán khi ánh xạ từ đầu vào sang đầu ra. A là một cách đo lỗi con người. C phụ thuộc mô hình và có thể thấp giả do quá khớp. D là phương sai.

### Câu 2

Giả sử một nhóm chuyên gia sai 2%, một chuyên gia riêng lẻ sai 3%. Mô hình có lỗi train 5% và lỗi dev 9%. Để chẩn đoán mô hình, nên ưu tiên gì?

A. Giảm độ chệch, vì lỗi train 5% lớn hơn phương sai 4%  
B. Giảm độ chệch, vì độ chệch tránh được là 7%, lớn hơn phương sai 4%  
C. Giảm phương sai, vì phương sai 4% lớn hơn độ chệch tránh được 3%  
D. Giảm phương sai, vì phương sai 4% lớn hơn độ chệch tránh được 2%  

**Đáp án:** C. **Giải thích:** Mốc ước lượng lỗi Bayes là 2%, nên độ chệch tránh được là 3% và phương sai là 4%. A so lỗi train thô mà không trừ mốc. B lấy lỗi dev trừ mốc. D dùng mốc của chuyên gia riêng lẻ.

### Câu 3

Với một nhiệm vụ đọc ảnh, người mới sai 6%, một chuyên gia sai 1,5%, một nhóm chuyên gia thảo luận sai 0,8%. Nên lấy giá trị nào để ước lượng lỗi Bayes?

A. 0,8%, là mức thấp nhất con người đã đạt  
B. 1,5%, là mức của một chuyên gia điển hình  
C. 6%, vì người mới phản ánh độ khó thật của ảnh  
D. 2,77%, là trung bình cộng của ba mức đã đo  

**Đáp án:** A. **Giải thích:** Lỗi Bayes không cao hơn bất kỳ mức nào đã đạt được, nên mức thấp nhất cho ước lượng sát nhất. B, C, D đều cao hơn 0,8% nên sẽ đánh giá thấp độ chệch còn tránh được.

### Câu 4

Vì sao việc cải thiện thường khó hơn khi mô hình đã vượt con người? (chọn nhiều)

A. Con người khó cung cấp nhãn tốt hơn dự đoán của mô hình  
B. Lỗi Bayes của bài toán tăng dần khi mô hình ngày càng chính xác  
C. Phân tích lỗi thủ công dựa trên trực giác con người kém tác dụng  
D. Mốc con người không còn cho biết độ chệch còn tránh được là bao nhiêu  

**Đáp án:** A, C, D. **Giải thích:** Ba công cụ dựa vào con người đều yếu đi. B sai vì lỗi Bayes là đặc tính của bài toán và phân phối dữ liệu, không thay đổi theo mô hình.

### Câu 5

Đúng hay sai: Khi lỗi train của mô hình đã thấp hơn lỗi của nhóm chuyên gia tốt nhất, ta vẫn tính chính xác được độ chệch tránh được bằng cách coi lỗi của nhóm đó là lỗi Bayes.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi đó lỗi Bayes có thể thấp hơn nhiều so với lỗi của nhóm, hoặc mô hình đã quá khớp tập train. Phép trừ cho số âm và không cho biết còn bao nhiêu độ chệch.

### Câu 6

Bài toán nào sau đây có đặc điểm thuận lợi nhất để học máy vượt con người?

A. Hiểu hàm ý mỉa mai trong một cuộc trò chuyện giữa hai người bạn  
B. Nhận ra người quen trong một bức ảnh chụp rõ nét ở cự ly gần  
C. Chép lại lời nói của một người đang nói rõ ràng trong phòng yên tĩnh  
D. Dự đoán lượt nhấp quảng cáo từ rất nhiều bản ghi dạng bảng  

**Đáp án:** D. **Giải thích:** Dữ liệu có cấu trúc, khối lượng rất lớn và con người không có năng khiếu tự nhiên cho việc này. A, B, C là các việc nhận thức tự nhiên mà con người vốn làm rất tốt.

### Câu 7

Giả sử bộ phân loại ảnh mờ có lỗi train 8%, lỗi dev 10%, còn mức tốt nhất của con người là 7,5%. Bước nào hợp lý nhất?

A. Tăng mạnh số lớp của mạng để kéo lỗi train xuống gần bằng không  
B. Thêm dữ liệu train và tăng regularization để thu hẹp khoảng cách dev  
C. Train thêm nhiều epoch và bỏ dropout để mô hình khớp tập train hơn  
D. Giữ nguyên mô hình vì lỗi train và lỗi dev đều đã gần mức con người  

**Đáp án:** B. **Giải thích:** Độ chệch tránh được là 0,5% còn phương sai là 2%, nên ưu tiên giảm phương sai. A và C nhắm vào độ chệch và dễ làm quá khớp nặng hơn. D bỏ qua khoảng cách 2% giữa dev và train.

### Câu 8

Một nhóm chuyên gia sai 0,5%. Mô hình có lỗi train 0,3% và lỗi dev 0,4%. Vì sao khó quyết định nên giảm độ chệch hay giảm phương sai?

**Đáp án:** Vì lỗi train đã thấp hơn mốc con người nên không biết lỗi Bayes thật là bao nhiêu: có thể là 0,1% và còn độ chệch để giảm, có thể là 0,3% và mô hình gần tối ưu, hoặc cao hơn và mô hình đã quá khớp tập train. Phương sai đo được là 0,1%, nhưng không có con số độ chệch đáng tin để so với nó.

## 12. Tóm tắt kiến thức

- Con người là mốc hữu ích; tiến bộ thường nhanh khi còn kém con người và chậm lại khi đã gần hoặc vượt.
- Lỗi Bayes là giới hạn thấp nhất; với việc nhận thức tự nhiên, lỗi của nhóm người giỏi nhất là ước lượng thay thế cho nó.
- Avoidable bias bằng lỗi train trừ lỗi Bayes; variance bằng lỗi dev trừ lỗi train.
- Độ chệch cao thì làm mô hình mạnh hơn hoặc tối ưu tốt hơn; phương sai cao thì thêm dữ liệu, điều chuẩn, tăng cường dữ liệu.
- Vượt con người rồi, nhãn, phân tích lỗi thủ công và mốc so sánh đều kém hữu dụng hơn.
- Học máy vượt con người rõ ở nhiều bài toán dữ liệu có cấu trúc, và đang tiến xa ở cả nhận thức và y tế.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên tự đọc thêm: Bayes error rate; bias-variance tradeoff; cuốn Machine Learning Yearning của Andrew Ng; ImageNet Large Scale Visual Recognition Challenge.

## 14. Bài học tiếp theo

Tiếp theo: [Ôn tập: Chiến lược và mục tiêu](./04-on-tap-chien-luoc-va-muc-tieu.md). Bài ôn giúp bạn ghép tính trực giao, chỉ số đánh giá và mốc con người thành một cách ra quyết định thống nhất.
