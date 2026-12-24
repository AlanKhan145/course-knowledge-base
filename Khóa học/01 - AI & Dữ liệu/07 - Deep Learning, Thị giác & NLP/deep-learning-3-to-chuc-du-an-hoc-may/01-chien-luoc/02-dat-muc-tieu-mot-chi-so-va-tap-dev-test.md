---
id: "dl3--02"
title: "Đặt mục tiêu: một chỉ số và tập dev, test"
description: "Sau bài này, người học chọn được chỉ số đánh giá, thiết lập được tập dev và test, và biết khi nào phải đổi chúng."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "chi-so-danh-gia", "dev-test-set", "precision-recall"]
objectives:
  - "Tính được precision, recall, F1 và giải thích vì sao nên có một chỉ số duy nhất"
  - "Vận dụng tiêu chí tối ưu hóa và tiêu chí thỏa mãn để chọn mô hình"
  - "Thiết lập được tập dev, test cùng phân phối với kích thước hợp lý"
  - "Nhận ra khi nào cần đổi chỉ số đánh giá hoặc tập dev, test"
prerequisites:
  - "Bài trước: Chiến lược học máy và tính trực giao"
assessment: true
---

# Đặt mục tiêu: một chỉ số và tập dev, test

> [!SUMMARY] Tóm tắt nhanh
> Muốn cải tiến nhanh, nhóm cần một đích rõ ràng: một cách chấm điểm mô hình và một tập dữ liệu giống thứ mô hình sẽ gặp thật. Đặt sai đích thì tối ưu giỏi đến đâu cũng phí công.

## 1. Tổng quan

Làm học máy là thử rất nhiều thứ: chỉnh siêu tham số, đổi thuật toán, đổi cách xây hệ thống. Sau mỗi lần thử, bạn phải trả lời được câu hỏi: mô hình mới có tốt hơn mô hình cũ không? Bài này nói về cách đặt "cái đích" để trả lời câu đó, gồm chỉ số đánh giá và tập dev, test. Đây là phần nền của module chiến lược, trước khi so mô hình với hiệu suất của con người.

## 2. Mục tiêu học tập

- [ ] Tính được precision, recall, F1 và giải thích vì sao nên có một chỉ số duy nhất.
- [ ] Vận dụng tiêu chí tối ưu hóa và tiêu chí thỏa mãn để chọn mô hình.
- [ ] Thiết lập được tập dev, test cùng phân phối với kích thước hợp lý.
- [ ] Nhận ra khi nào cần đổi chỉ số đánh giá hoặc tập dev, test.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Chiến lược học máy và tính trực giao](./01-chien-luoc-hoc-may-va-tinh-truc-giao.md).

Hai điều cần nhớ:

- **Tính trực giao**: mỗi "núm chỉnh" nên giải quyết một vấn đề riêng. Ở đây, chọn đích là một việc, bắn trúng đích là việc khác.
- Ba tập dữ liệu: **train** (tập huấn luyện) để học tham số, **dev** (tập phát triển) để so sánh và chọn mô hình, **test** (tập kiểm tra) để đánh giá lần cuối.

## 4. Thử đoán trước

1. Mô hình A tìm được nhiều ảnh mèo hơn, mô hình B ít nhận nhầm hơn. Bạn chọn mô hình nào?
2. Có 1 triệu mẫu, bạn có cần dành 300.000 mẫu để kiểm tra không?
3. Mô hình đạt kết quả rất tốt trên tập dev nhưng người dùng vẫn phàn nàn. Lỗi có thể nằm ở đâu ngoài mô hình?

## 5. Kiến thức cốt lõi

### 5.1. Vòng lặp thực nghiệm và một chỉ số duy nhất

Công việc học máy là một vòng lặp: có ý tưởng, viết mã và huấn luyện, chạy thử, đánh giá, phân tích, rồi nảy ra ý tưởng tiếp theo.

```mermaid
flowchart LR
    A["Ý tưởng"] --> B["Viết mã và huấn luyện trên train"]
    B --> C["Chấm trên dev bằng một chỉ số"]
    C --> D["Phân tích và tinh chỉnh"]
    D --> A
    C --> E["Đánh giá cuối trên test"]
```

**Single number evaluation metric** (chỉ số đánh giá duy nhất) là một con số đại diện cho chất lượng mô hình. Có nó, bạn nhìn là biết mô hình mới hơn hay kém, nên quyết định nhanh và cải tiến nhanh.

### 5.2. Precision và recall

Xét bài toán nhận diện ảnh mèo. **TP** là ảnh mèo được nhận đúng là mèo. **FP** là ảnh không phải mèo bị nhận là mèo. **FN** là ảnh mèo bị bỏ sót.

**Precision** (độ chính xác của dự đoán dương) trả lời: trong những ảnh mô hình bảo là mèo, bao nhiêu phần thật sự là mèo?

$$\text{Precision} = \frac{TP}{TP + FP}$$

Precision 95% nghĩa là khi mô hình báo "mèo", có khoảng 95% khả năng ảnh đó là mèo thật.

**Recall** (độ bao phủ) trả lời: trong tất cả ảnh mèo thật, mô hình tìm được bao nhiêu phần?

$$\text{Recall} = \frac{TP}{TP + FN}$$

Recall 90% nghĩa là nếu tập dev có 100 ảnh mèo, mô hình nhận đúng 90 ảnh.

Ví dụ minh họa (tính tay): TP = 90, FP = 30, FN = 10. Khi đó precision là 90/120 = 75%, còn recall là 90/100 = 90%.

### 5.3. F1-score: gộp hai số thành một

Hai chỉ số này thường đánh đổi nhau. Mô hình "dễ dãi" báo mèo nhiều hơn thì sót ít (recall cao) nhưng nhầm nhiều (precision thấp). Mô hình "khó tính" thì ngược lại. Nếu A có recall cao hơn còn B có precision cao hơn, bạn không biết ai tốt hơn.

**F1-score** là cách tiêu chuẩn để gộp precision $P$ và recall $R$. Nó là **harmonic mean** (trung bình điều hòa) của hai số:

$$F_1 = \frac{2PR}{P + R}$$

Ví dụ minh họa (tính tay):

| Mô hình | Precision | Recall | F1 |
|---|---|---|---|
| A | 95% | 90% | khoảng 92,4% |
| B | 98% | 85% | khoảng 91,0% |

F1 của A cao hơn, nên chọn A. Chỉ cần nhìn một cột. F1 cân bằng hai mặt, dễ so sánh và giúp ra quyết định nhanh.

F1 không phải chỉ số duy nhất có thể dùng. Giả sử bạn đo tỷ lệ lỗi của mỗi mô hình ở nhiều khu vực khác nhau. **Lỗi trung bình** của các khu vực cũng gộp được nhiều con số thành một.

### 5.4. Tiêu chí tối ưu hóa và tiêu chí thỏa mãn

Không phải yếu tố nào cũng gộp được một cách tự nhiên, chẳng hạn độ chính xác và thời gian chạy. Có hai cách xử lý.

**Cách 1: viết một công thức tổng hợp**, ví dụ:

$$\text{Điểm} = \text{Độ chính xác} - 0{,}5 \times \text{Thời gian chạy}$$

Cách này khá gượng ép. Hệ số 0,5 khó giải thích, hai đại lượng khác đơn vị, và đổi đơn vị thời gian là thứ hạng có thể đổi.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học gọi công thức này là "tổng chi phí". Vì độ chính xác càng cao càng tốt và thời gian bị trừ đi, đây là một điểm số cần làm lớn nhất, không phải chi phí cần làm nhỏ nhất.

**Cách 2: phân vai cho từng tiêu chí.**

- **Optimizing metric** (tiêu chí tối ưu hóa): càng tốt càng quý. Ví dụ: độ chính xác.
- **Satisficing metric** (tiêu chí thỏa mãn): chỉ cần qua ngưỡng. Ví dụ: thời gian chạy không quá 100 mili giây.

Ví dụ minh họa:

| Mô hình | Độ chính xác | Thời gian chạy | Đạt ngưỡng 100 ms |
|---|---|---|---|
| A | 90% | 80 ms | Có |
| B | 92% | 95 ms | Có |
| C | 95% | 1.500 ms | Không |

B được chọn vì có độ chính xác cao nhất trong số các mô hình chạy không quá 100 ms. C chính xác hơn nhưng bị loại.

Tổng quát, khi có $N$ tiêu chí: chọn 1 tiêu chí để tối ưu hóa, là thứ quan trọng nhất; $N-1$ tiêu chí còn lại là tiêu chí thỏa mãn, đạt ngưỡng rồi thì không cần tốt thêm. Nhờ vậy, mô hình phù hợp lộ ra rất nhanh.

### 5.5. Tập dev, test: cùng phân phối

Quy trình chuẩn là thử nhiều ý tưởng, huấn luyện trên train, dùng dev để chọn mô hình, cải thiện trên dev đến khi ưng ý, rồi mới đánh giá trên test.

Nguyên tắc quan trọng nhất: **dev và test phải đến từ cùng một phân phối** (distribution), tức cùng loại dữ liệu với tỷ lệ các nhóm như nhau. Phân phối đó phải phản ánh dữ liệu bạn mong gặp trong tương lai và muốn làm tốt.

Hãy hình dung bắn cung. Tập dev cùng với chỉ số đánh giá là tấm bia. Nhóm dành hàng tháng để ngắm vào đó. Nếu test là một tấm bia đặt chỗ khác, công ngắm trước đó có thể thành vô nghĩa.

Cách làm đúng khi dữ liệu đến từ nhiều khu vực:

- Lấy mẫu từ tất cả các khu vực và nguồn để đủ đa dạng, đại diện.
- Trộn ngẫu nhiên, sau đó mới chia thành dev và test.
- Không chia kiểu "khu vực này làm dev, khu vực kia làm test".

### 5.6. Kích thước các tập

| Cách chia | Train | Dev | Test | Phù hợp khi |
|---|---|---|---|---|
| Cũ, hai tập | 70% | không có | 30% | Vài trăm đến vài nghìn mẫu |
| Cũ, ba tập | 60% | 20% | 20% | Vài trăm đến vài nghìn mẫu |
| Dữ liệu lớn | 98% | 1% | 1% | Khoảng 1 triệu mẫu |

Với 1 triệu mẫu, 1% đã là 10.000 mẫu, thường đủ để đánh giá. Mạng sâu rất "khát dữ liệu", nên giữ quá nhiều cho dev và test là lãng phí dữ liệu huấn luyện. Tỷ lệ 98/1/1 là ví dụ, không phải luật cố định.

## 6. Giải thích chi tiết

### 6.1. Vì sao F1 dùng trung bình điều hòa

Trung bình điều hòa bị kéo mạnh về số nhỏ. Ví dụ minh họa (tính tay): $P = 100\%$, $R = 10\%$ cho trung bình cộng 55%, nhưng F1 chỉ khoảng 18%. Một mô hình bỏ sót gần hết không thể được điểm cao chỉ nhờ precision đẹp.

F1 coi precision và recall quan trọng như nhau. Nếu bài toán của bạn sợ một loại lỗi hơn hẳn, hãy dùng chỉ số khác, hoặc đặt một bên làm tiêu chí thỏa mãn.

### 6.2. Bao nhiêu mẫu test là đủ

Test cần đủ lớn để bạn tin được con số đo ra. Với các mẫu độc lập và tỷ lệ lỗi thật là $p$, độ dao động (sai số chuẩn) của tỷ lệ lỗi đo trên $n$ mẫu là $\sqrt{p(1-p)/n}$. Tính tay với $p = 10\%$:

| Số mẫu test | Sai số chuẩn |
|---|---|
| 100 | 3 điểm phần trăm |
| 10.000 | 0,3 điểm phần trăm |

Nếu bạn cần phân biệt hai mô hình chênh nhau 1 điểm phần trăm, 100 mẫu là quá ít. Ứng dụng đòi độ tin cậy rất cao có thể cần 100.000 mẫu hoặc hơn. Khi dữ liệu lớn, con số đó vẫn thường nhỏ hơn nhiều so với 30%, và không nhất thiết phải tới hàng triệu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết "10.000 mẫu đủ để đánh giá hiệu suất trên 100.000 mẫu". Cách hiểu đúng là: test cần đủ lớn để ước lượng hiệu suất đáng tin, và 10.000 hay 100.000 mẫu có thể đã đủ, tùy độ chính xác bạn cần.

### 6.3. Có bỏ được tập test không

Một số ứng dụng chỉ cần train và dev: khi bạn không cần con số chính xác về hiệu suất cuối cùng, và dev đủ lớn để khó bị overfit vào nó. Dù vậy, đa số trường hợp vẫn nên có test.

> [!WARNING] Cảnh báo
> Nếu bạn tinh chỉnh mô hình dựa trên kết quả ở "tập test", thì thực chất nó là tập dev. Con số đo trên đó thường lạc quan hơn thực tế. Hãy gọi đúng tên, và nếu cần đánh giá khách quan thì chuẩn bị một tập test chưa từng dùng.

### 6.4. Khi nào đổi chỉ số, khi nào đổi tập dữ liệu

Dev và chỉ số giúp cả nhóm có đích chung. Nhưng giữa dự án, bạn có thể nhận ra đích đặt sai. Khi đó hãy sửa đích.

| Dấu hiệu | Nên đổi |
|---|---|
| Chỉ số xếp mô hình A trên B, nhưng thực tế B mới tốt hơn | Chỉ số đánh giá |
| Kết quả ngoài thực tế khác xa kết quả trên dev, test | Xem lại cả chỉ số và dev, test |
| Dev, test không đại diện hoặc lệch so với điều kiện triển khai | Tập dev, test |

Áp dụng tính trực giao, hãy tách hai bước: **xác định chỉ số đúng** (đặt bia), rồi **tối ưu mô hình theo chỉ số đó** (bắn). Đừng chờ có chỉ số hoàn hảo mới bắt đầu. Đặt một chỉ số hợp lý, chạy, và sửa kịp thời khi thấy sai.

> [!TIP] Mẹo
> Mỗi lần đổi chỉ số hoặc tập dev, hãy báo cho cả nhóm và chấm lại các mô hình đang so sánh. Điểm cũ và điểm mới không so được với nhau.

## 7. Ví dụ minh họa

**Tình huống.** Bạn xây bộ phân loại mèo để tìm ảnh mèo cho người dùng yêu mèo. Chỉ số ban đầu là **classification error** (tỷ lệ lỗi phân loại). Thuật toán A có lỗi thấp hơn B, nhưng A để lọt ảnh khiêu dâm vào danh sách "mèo", còn B thì không.

**Bước 1: nhận ra vấn đề.** Chỉ số xếp A trên B, trong khi người dùng và công ty rõ ràng thích B. Chỉ số đang xếp hạng sai.

**Bước 2: sửa chỉ số.** Cho lỗi trên ảnh khiêu dâm trọng số lớn hơn:

$$\text{Error}_w = \frac{\sum_{i=1}^{m} w^{(i)} \, \mathbb{1}\{\hat{y}^{(i)} \neq y^{(i)}\}}{\sum_{i=1}^{m} w^{(i)}}$$

Trong đó $m$ là số mẫu trong tập dev, $\mathbb{1}\{\cdot\}$ bằng 1 khi dự đoán sai, $w^{(i)} = 1$ với ảnh thường và chẳng hạn $w^{(i)} = 10$ với ảnh khiêu dâm.

**Bước 3: chấm lại (ví dụ minh họa, tính tay).** Dev có 1.000 ảnh, trong đó 20 ảnh khiêu dâm, nên tổng trọng số là $980 + 200 = 1180$.

| Thuật toán | Lỗi trên ảnh thường | Lỗi trên ảnh khiêu dâm | Lỗi thường | Lỗi có trọng số |
|---|---|---|---|---|
| A | 25 | 5 | 3,0% | 75/1180, khoảng 6,4% |
| B | 50 | 0 | 5,0% | 50/1180, khoảng 4,2% |

Chỉ số mới xếp B trên A, khớp với điều bạn thật sự muốn.

**Bước 4: kiểm tra tập dữ liệu.** Giả sử dev, test chỉ gồm ảnh chất lượng cao từ Internet, còn khi triển khai trên ứng dụng di động, thuật toán chạy kém vì ảnh người dùng chụp khác hẳn. Lúc này sửa công thức không giúp được. Bạn phải đổi dev, test để chúng giống ảnh thực tế.

**Một bài học đắt giá.** Một nhóm tối ưu mô hình dự đoán khả năng trả khoản vay trên tập dev chỉ có dữ liệu từ các khu vực thu nhập trung bình. Sau nhiều tháng, họ thử trên khu vực thu nhập thấp và mô hình hoạt động kém. Theo tài liệu khóa học, nhóm phải làm lại và mất 3 tháng. Nguyên nhân là tập dev không phản ánh đúng nơi mô hình cần làm tốt.

## 8. Thực hành

**Đề 1: hệ thống từ kích hoạt.** **Wake word** (từ kích hoạt) là từ đánh thức thiết bị điều khiển bằng giọng nói, như "Alexa" (Amazon Echo), "OK Google" (Google Assistant), "Hey Siri" (Apple), "Ni Hao Baidu" (Baidu). Hai thứ cần đo là độ chính xác (có người gọi thì thiết bị phản hồi đúng) và số lần báo động sai (không ai gọi mà thiết bị tự bật). Hãy chọn tiêu chí tối ưu hóa và tiêu chí thỏa mãn.

**Đề 2: chọn mô hình.** Yêu cầu: thời gian chạy không quá 100 ms, sau đó F1 càng cao càng tốt. Số liệu giả định:

| Mô hình | Precision | Recall | Thời gian chạy |
|---|---|---|---|
| M1 | 90% | 80% | 60 ms |
| M2 | 85% | 88% | 90 ms |
| M3 | 92% | 90% | 180 ms |
| M4 | 98% | 70% | 40 ms |

**Đề 3: chia dữ liệu.** Bạn có 2 triệu mẫu từ nhiều khu vực và muốn chia 98/1/1. Tính số mẫu mỗi tập và nêu cách lấy dev, test.

- [ ] Tôi đã chọn được vai trò cho hai tiêu chí ở đề 1.
- [ ] Tôi đã loại mô hình không đạt ngưỡng trước khi so F1.
- [ ] Tôi đã tính số mẫu và mô tả cách trộn, chia dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Đề 1.** Tối ưu hóa độ chính xác khi có người gọi. Thỏa mãn: không quá 1 lần báo động sai mỗi 24 giờ. Thiết bị phản hồi tốt khi cần mà không gây phiền vì tự bật liên tục.

**Đề 2.** M3 bị loại vì chạy 180 ms. F1 tính tay: M1 khoảng 84,7%, M2 khoảng 86,5%, M4 khoảng 81,7%. Chọn M2.

Có thể kiểm tra bằng mã:

```python
models = {
    "M1": (0.90, 0.80, 60),
    "M2": (0.85, 0.88, 90),
    "M3": (0.92, 0.90, 180),
    "M4": (0.98, 0.70, 40),
}

def f1(precision, recall):
    return 2 * precision * recall / (precision + recall)

passed = [name for name, (_, _, ms) in models.items() if ms <= 100]
best = max(passed, key=lambda name: f1(models[name][0], models[name][1]))
print(best)
```

**Đề 3.** Train 1.960.000 mẫu, dev 20.000, test 20.000. Với dev và test: lấy mẫu từ mọi khu vực, trộn ngẫu nhiên rồi mới chia đôi, để hai tập cùng phân phối.

</details>

## 9. Những lỗi thường gặp

- **Nhầm precision với recall** — nhìn mẫu số. Precision chia cho số mẫu mô hình *dự đoán* là dương, recall chia cho số mẫu *thật sự* dương.
- **Nhầm tiêu chí thỏa mãn với tiêu chí tối ưu hóa** — hỏi: "Vượt ngưỡng rồi, tốt thêm có đáng đánh đổi không?". Nếu không, đó là tiêu chí thỏa mãn.
- **Nhầm "chia ngẫu nhiên" với "chia theo khu vực"** — dev lấy từ vài khu vực, test lấy từ khu vực khác là hai phân phối khác nhau. Phải gộp, trộn rồi mới chia.
- **Nhầm lỗi của chỉ số với lỗi của mô hình** — điểm trên dev đẹp mà thực tế kém thì đừng vội chỉnh mô hình. Hãy kiểm tra chỉ số và dữ liệu dev trước.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân:

1. Vì sao hai chỉ số riêng lẻ làm bạn chậm quyết định hơn một chỉ số?
2. Trong một dự án bạn biết, tiêu chí nào nên tối ưu hóa, tiêu chí nào chỉ cần thỏa mãn?
3. Vì sao dev và test phải cùng phân phối? Hãy dùng hình ảnh bắn cung theo cách của bạn.
4. Dấu hiệu nào cho bạn biết đã đến lúc đổi chỉ số hoặc tập dev?

## 11. Câu hỏi ôn tập

### Câu 1

Một mô hình gắn nhãn "mèo" cho 80 ảnh, trong đó 60 ảnh đúng là mèo. Tập dữ liệu có tổng cộng 100 ảnh mèo. Precision và recall là bao nhiêu?

A. Precision 60%, recall 75%  
B. Precision 75%, recall 60%  
C. Precision 75%, recall 80%  
D. Precision 80%, recall 60%  

**Đáp án:** B. **Giải thích:** Precision là 60/80 = 75%, recall là 60/100 = 60%. A đảo hai chỉ số. C và D lấy 80, là số ảnh được dự đoán, đặt sai vào công thức.

### Câu 2

Yêu cầu là thời gian chạy không quá 100 ms, sau đó độ chính xác càng cao càng tốt. Nên chọn mô hình nào?

A. Mô hình đạt 97% và chạy 400 ms  
B. Mô hình đạt 89% và chạy 20 ms  
C. Mô hình đạt 91% và chạy 70 ms  
D. Mô hình đạt 93% và chạy 99 ms  

**Đáp án:** D. **Giải thích:** D đạt ngưỡng và chính xác nhất trong các mô hình đạt ngưỡng. A vượt ngưỡng nên bị loại. B và C đạt ngưỡng nhưng kém chính xác hơn; chạy nhanh hơn không được cộng điểm.

### Câu 3

Giả sử bộ lọc ảnh mèo A có tỷ lệ lỗi thấp hơn bộ lọc B, nhưng A để lọt ảnh khiêu dâm còn B thì không. Nhóm nên làm gì trước?

A. Sửa chỉ số để lỗi trên ảnh khiêu dâm bị phạt nặng hơn  
B. Giữ chỉ số hiện tại và triển khai A vì A có tỷ lệ lỗi thấp hơn  
C. Bỏ ảnh khiêu dâm khỏi tập dev để tỷ lệ lỗi của A phản ánh đúng hơn  
D. Tăng kích thước tập test cho đến khi B có tỷ lệ lỗi thấp hơn A  

**Đáp án:** A. **Giải thích:** Chỉ số đang xếp hạng sai nên phải sửa chỉ số, ví dụ bằng trọng số. B bỏ qua tác hại thật. C che giấu đúng loại lỗi cần đo. D không thay đổi cách tính lỗi, nên không giải quyết được nguyên nhân.

### Câu 4

Những cách làm nào hợp lý khi thiết lập tập dev và test? (chọn nhiều)

A. Trộn dữ liệu của mọi khu vực rồi chia ngẫu nhiên thành dev và test  
B. Lấy dev từ các khu vực đã có nhiều dữ liệu, lấy test từ các khu vực còn lại  
C. Chọn dữ liệu giống với dữ liệu mà mô hình sẽ phải xử lý sau khi triển khai  
D. Lấy dev từ ảnh sắc nét trên Internet để dễ gán nhãn, dù người dùng gửi ảnh mờ  

**Đáp án:** A, C. **Giải thích:** A giúp hai tập cùng phân phối, C giúp đích tối ưu sát thực tế. B làm dev và test khác phân phối. D khiến nhóm tối ưu cho loại dữ liệu không phải thứ sẽ gặp.

### Câu 5

Có 1.000.000 mẫu để huấn luyện một mạng sâu. Cách chia train, dev, test nào hợp lý nhất trong tình huống thông thường?

A. 60% train, 20% dev, 20% test  
B. 33% train, 33% dev, 34% test  
C. 98% train, 1% dev, 1% test  
D. 10% train, 45% dev, 45% test  

**Đáp án:** C. **Giải thích:** 1% đã là 10.000 mẫu cho mỗi tập dev và test, phần còn lại dành cho huấn luyện. A hợp với dữ liệu nhỏ, ở đây giữ tới 400.000 mẫu là lãng phí. B và D làm tập train quá ít.

### Câu 6

Đúng hay sai: Một tập dữ liệu đã được dùng nhiều lần để tinh chỉnh mô hình vẫn cho ước lượng khách quan về hiệu suất cuối cùng, miễn là nó được đặt tên là tập test.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên gọi không quyết định vai trò. Khi đã tinh chỉnh dựa trên tập đó, nó đang làm tập dev và kết quả trên nó thường lạc quan hơn thực tế.

### Câu 7

Giả sử một nhóm có tập dev, test gồm ảnh chất lượng cao từ Internet. Mô hình đạt kết quả tốt trên đó nhưng chạy kém trên ứng dụng di động. Vấn đề là gì và nên làm gì?

**Đáp án:** Tập dev, test không đại diện cho ảnh người dùng gửi từ điện thoại, nên nhóm đang tối ưu sai đích. Cần đổi dev, test (cùng phân phối) để phản ánh ảnh thực tế, rồi đánh giá lại và tiếp tục tối ưu.

### Câu 8

Một mô hình có precision 100% và recall 20%. F1-score của nó gần với giá trị nào nhất?

A. 60%  
B. 20%  
C. 45%  
D. 33%  

**Đáp án:** D. **Giải thích:** F1 bằng 2 × 1,0 × 0,2 / 1,2, khoảng 33%. A là trung bình cộng, không phải trung bình điều hòa. B chỉ lấy giá trị nhỏ hơn. C là căn bậc hai của tích hai số, tức trung bình nhân.

## 12. Tóm tắt kiến thức

- Một chỉ số duy nhất giúp so mô hình nhanh, nhờ đó vòng lặp ý tưởng, thử nghiệm, đánh giá quay nhanh hơn.
- Precision và recall thường đánh đổi nhau; F1 là trung bình điều hòa của hai số.
- Với nhiều tiêu chí, chọn 1 tiêu chí tối ưu hóa và đặt ngưỡng cho $N-1$ tiêu chí còn lại.
- Dev và test phải cùng phân phối, giống dữ liệu bạn muốn làm tốt trong tương lai.
- Dữ liệu lớn cho phép dev, test chiếm tỷ lệ rất nhỏ, miễn là đủ mẫu để tin được kết quả.
- Khi chỉ số hoặc dữ liệu dev không còn phản ánh thực tế, hãy đổi chúng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên tự đọc thêm: confusion matrix, precision và recall, F-score, optimizing và satisficing metric, sai số chuẩn của một tỷ lệ, distribution shift.

## 14. Bài học tiếp theo

Tiếp theo: [So với hiệu suất cấp độ con người](./03-so-voi-hieu-suat-cap-do-con-nguoi.md). Khi đã có đích, bạn cần một mốc để biết mô hình còn cách đích bao xa và nên cải thiện phần nào trước.
