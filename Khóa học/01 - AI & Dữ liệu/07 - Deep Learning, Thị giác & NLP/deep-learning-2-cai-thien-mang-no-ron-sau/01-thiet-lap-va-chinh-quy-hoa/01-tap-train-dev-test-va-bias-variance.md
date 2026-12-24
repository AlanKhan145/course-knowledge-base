---
id: "dl2--01"
title: "Tập train, dev, test và bias, variance"
description: "Sau bài này bạn chia được dữ liệu thành train, dev, test hợp lý, chẩn đoán bias và variance từ tỷ lệ lỗi và chọn đúng hướng cải thiện mô hình."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "bias-variance", "data-split"]
objectives:
  - "Giải thích vai trò của tập train, dev, test và chọn tỷ lệ chia theo quy mô dữ liệu"
  - "Chẩn đoán bias, variance từ lỗi train, lỗi dev và Bayes error"
  - "Vận dụng quy trình cơ bản để chọn giải pháp phù hợp với từng chẩn đoán"
  - "So sánh cách nhìn bias-variance tradeoff truyền thống và trong học sâu"
prerequisites:
  - "Khuyến nghị biết Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông"
assessment: true
---

# Tập train, dev, test và bias, variance

> [!SUMMARY] Tóm tắt nhanh
> Chia dữ liệu đúng cách giúp bạn biết mô hình đang sai vì học chưa đủ hay vì học vẹt. Biết đúng bệnh thì mới chọn đúng thuốc, thay vì thử ngẫu nhiên.

## 1. Tổng quan

Khi xây một mạng nơ-ron, hiếm khi bạn chọn đúng số lớp, số đơn vị ẩn hay learning rate ngay lần đầu. Bạn đi theo vòng lặp: nêu ý tưởng, viết mã, chạy thử, xem kết quả rồi sửa. Tổ chức dữ liệu tốt giúp vòng lặp này quay nhanh hơn, nhờ đó sớm tìm được mô hình hiệu suất cao. Nó cũng cho biết thuật toán đang lỗi ở đâu để bạn cải thiện đúng chỗ. Đây là bài mở đầu khóa, đặt nền cho các kỹ thuật chính quy hóa và tối ưu ở những bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tập train, dev, test và chọn tỷ lệ chia theo quy mô dữ liệu.
- [ ] Chẩn đoán bias, variance từ lỗi train, lỗi dev và Bayes error.
- [ ] Vận dụng quy trình cơ bản để chọn giải pháp phù hợp với từng chẩn đoán.
- [ ] So sánh cách nhìn bias-variance tradeoff truyền thống và trong học sâu.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết Python, NumPy cơ bản, đại số tuyến tính và đạo hàm phổ thông. Bài vẫn giải thích đủ để bạn học độc lập.

Hai khái niệm cần nhớ:

- **Tham số** ($W^{[l]}$, $b^{[l]}$ của lớp $l$) được mô hình học từ dữ liệu.
- **Siêu tham số** (số lớp, số đơn vị ẩn, learning rate) do bạn chọn trước khi huấn luyện.

## 4. Thử đoán trước

1. Bạn có một triệu mẫu. Có cần dành 200.000 mẫu chỉ để so sánh các mô hình không?
2. Một mô hình sai 1% trên dữ liệu đã học nhưng sai 11% trên dữ liệu mới. Vấn đề là gì?
3. Lỗi huấn luyện 15% có chắc chắn là tệ không?

## 5. Kiến thức cốt lõi

### 5.1. Ba tập dữ liệu, ba nhiệm vụ

| Tập | Dùng để làm gì | Ví như |
|---|---|---|
| **Train set** (tập huấn luyện) | Học tham số | Bài tập luyện hằng ngày |
| **Dev set** (tập phát triển) | So sánh mô hình, chọn siêu tham số | Đề thi thử |
| **Test set** (tập kiểm tra) | Đánh giá khách quan mô hình đã chốt | Kỳ thi thật |

Bạn huấn luyện nhiều mô hình trên train set, chọn mô hình tốt nhất trên dev set, rồi mới đo nó trên test set.

### 5.2. Tỷ lệ chia

Cách truyền thống là 70% train và 30% test. Nếu có dev set thì thường là 60% train, 20% dev, 20% test. Tỷ lệ này vẫn hợp lý khi dữ liệu nhỏ, khoảng 100 đến 10.000 mẫu.

Khi dữ liệu lên đến hàng triệu mẫu, phần dành cho dev và test nhỏ đi nhiều:

| Quy mô ví dụ (tính tay) | Tỷ lệ train/dev/test | Số mẫu tương ứng |
|---|---|---|
| 10.000 mẫu | 60/20/20 | 6.000 / 2.000 / 2.000 |
| 1.000.000 mẫu | 98/1/1 | 980.000 / 10.000 / 10.000 |
| 1.000.000 mẫu | 99,5/0,25/0,25 | 995.000 / 2.500 / 2.500 |

Lý do: dev set chỉ cần đủ lớn để phân biệt vài thuật toán với nhau. Test set chỉ cần đủ lớn để ước lượng độ chính xác cuối cùng một cách đáng tin. Phần còn lại nên dùng để huấn luyện.

### 5.3. Phân phối của các tập

**Phân phối dữ liệu** có thể hiểu là "dữ liệu đến từ đâu và trông như thế nào". Dev set và test set phải cùng phân phối. Train set được phép khác, để tận dụng nguồn dữ liệu lớn. Trường hợp train và dev/test lệch nhau gọi là **data mismatch** (lệch phân phối dữ liệu).

Ví dụ minh họa: bạn làm ứng dụng nhận diện mèo từ ảnh người dùng chụp bằng điện thoại. Train set có thể gồm rất nhiều ảnh đẹp thu từ web. Dev và test nên đều là ảnh chụp bằng điện thoại, vì đó là thứ mô hình sẽ gặp khi chạy thật.

### 5.4. Bias và variance

**Bias** (độ chệch) là phần sai mang tính hệ thống: mô hình không nắm được quy luật của dữ liệu. Bias cao dẫn đến **underfitting** (khớp chưa đủ). Ví dụ, dùng hồi quy tuyến tính cho dữ liệu có quan hệ phi tuyến thì đường thẳng luôn lệch xa thực tế.

**Variance** (phương sai) là mức độ mô hình thay đổi khi tập huấn luyện thay đổi. Variance cao dẫn đến **overfitting** (quá khớp): mô hình ghi nhớ dữ liệu huấn luyện thay vì học quy luật tổng quát. Một mạng sâu có quá nhiều tham số so với lượng dữ liệu dễ rơi vào trường hợp này.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bias không chỉ là khoảng cách giữa một dự đoán và giá trị thật, mà là phần sai do mô hình lệch một cách hệ thống. Variance đo sự thay đổi của mô hình khi đổi tập huấn luyện, không phải khi đổi một đầu vào.

### 5.5. Đọc bệnh từ hai con số

Với ảnh rõ, con người gần như không sai. Khi đó ta coi lỗi tốt nhất có thể đạt gần bằng 0% và đọc bảng như sau:

| Lỗi train | Lỗi dev | Chẩn đoán |
|---|---|---|
| 1% | 11% | Variance cao (overfitting) |
| 15% | 16% | Bias cao (underfitting) |
| 15% | 30% | Bias cao và variance cao (thảm họa) |
| 0,5% | 1% | Bias thấp, variance thấp (tốt) |

Quy tắc đọc:

- Lỗi train cao là dấu hiệu bias cao.
- Lỗi dev cao hơn lỗi train nhiều là dấu hiệu variance cao.
- Có cả hai dấu hiệu trên thì mô hình mắc cả hai bệnh.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> "Lỗi cả hai tập đều cao" chưa đủ để kết luận có cả bias cao và variance cao. Cặp 15% và 16% đều cao nhưng chỉ có bias cao. Cần thêm điều kiện lỗi dev cao hơn hẳn lỗi train.

## 6. Giải thích chi tiết

### 6.1. Bayes error: mốc để so sánh

**Bayes error** (lỗi Bayes) là lỗi nhỏ nhất mà bất kỳ mô hình nào có thể đạt được trên một bài toán. Nó khác 0 khi bản thân dữ liệu không đủ thông tin, chẳng hạn ảnh mờ đến mức con người cũng khó phân loại.

Vì vậy lỗi train cao hay thấp phải so với mốc này. Nếu Bayes error khoảng 15% thì lỗi train 15% đã gần tối ưu, không bị xem là bias cao. Trong thực tế ta thường không biết chính xác Bayes error. Với bài toán con người làm tốt, như nhìn ảnh, lỗi của con người là một ước lượng tham khảo. Nếu chưa mô hình nào làm tốt hơn một mức nào đó, hãy phân tích thêm xem giới hạn nằm ở dữ liệu hay ở mô hình.

Có thể viết gọn hai khoảng cách cần nhìn:

$$\text{khoảng cách bias} = \text{lỗi train} - \text{Bayes error}$$

$$\text{khoảng cách variance} = \text{lỗi dev} - \text{lỗi train}$$

Khoảng nào lớn hơn thường là nơi đáng xử lý trước.

### 6.2. Vì sao một mô hình có thể mắc cả hai bệnh

Bias cao nghĩa là không khớp tốt với dữ liệu nói chung. Variance cao nghĩa là quá linh hoạt ở một số chỗ. Hai điều này có thể cùng xảy ra ở các vùng khác nhau. Ví dụ minh họa: một đường phân chia gần như thẳng nên bỏ sót dạng cong của dữ liệu, nhưng lại uốn vòng để ôm vài điểm bị gán nhãn sai.

### 6.3. Quy trình huấn luyện cơ bản

```mermaid
flowchart TD
    A["Huấn luyện mô hình"] --> B{"Bias cao?"}
    B -->|"Có"| C["Mạng lớn hơn, train lâu hơn, tối ưu tốt hơn, đổi kiến trúc"]
    C --> A
    B -->|"Không"| D{"Variance cao?"}
    D -->|"Có"| E["Thêm dữ liệu, chính quy hóa, đổi kiến trúc"]
    E --> A
    D -->|"Không"| F["Chốt mô hình"]
```

**Bước 1: xử lý bias cao** (lỗi train cao so với Bayes error).

- Thêm lớp ẩn hoặc đơn vị ẩn. Nếu tài nguyên cho phép, mạng lớn hơn thường giảm được bias.
- Huấn luyện lâu hơn, vì có thể mô hình chưa tối ưu xong.
- Dùng thuật toán tối ưu tốt hơn như RMSprop hoặc Adam, sẽ học ở các bài sau.
- Thử kiến trúc khác phù hợp với dữ liệu hơn.

**Bước 2: xử lý variance cao** (lỗi dev cao dù lỗi train thấp).

- Thu thập thêm dữ liệu. Đây là cách tốt nhất nếu làm được.
- Dùng **regularization** (chính quy hóa), tức các kỹ thuật kìm mô hình lại để bớt học vẹt, như L1, L2, dropout.
- Thử kiến trúc khác.
- Giảm số tham số, chấp nhận rủi ro bias tăng lại.

**Bước 3: lặp lại** cho đến khi cả bias và variance ở mức chấp nhận được. Luôn nhớ mốc Bayes error: dữ liệu quá nhiễu thì không thể ép lỗi xuống mãi.

Với mô hình mắc cả hai bệnh, hãy giảm bias bằng cách tăng độ phức tạp, đồng thời giảm variance bằng chính quy hóa hoặc thêm dữ liệu. Giảm số tham số cũng giảm variance nhưng đi ngược hướng chữa bias, nên cần cân nhắc.

> [!TIP] Mẹo
> Trước khi bỏ công thu thập dữ liệu, hãy xem lỗi train. Nếu vấn đề là bias cao thì thêm dữ liệu cùng loại hầu như không giúp.

### 6.4. Bias-variance tradeoff xưa và nay

**Bias-variance tradeoff** là sự đánh đổi giữa hai loại lỗi.

| Khía cạnh | Cách nhìn trước đây | Với học sâu và dữ liệu lớn |
|---|---|---|
| Giảm bias | Thường làm tăng variance | Mở rộng mạng, ít làm tăng variance nếu chính quy hóa phù hợp |
| Giảm variance | Thường làm tăng bias | Thêm dữ liệu, hầu như không làm tăng bias |
| Chính quy hóa | Đổi bias lấy variance | Giảm variance, bias thường chỉ tăng một chút nếu mạng đủ lớn |

Nhờ có hai công cụ tác động khá độc lập, bạn đỡ phải hy sinh bên này để được bên kia. Đây không phải quy luật tuyệt đối: mạng lớn tốn tính toán hơn, còn dữ liệu mới có thể đắt hoặc khó kiếm.

### 6.5. Có cần test set không

Test set dùng để có một ước lượng khách quan cuối cùng. Nếu không cần con số đó, bạn có thể bỏ nó: huấn luyện trên train set và chọn mô hình trên dev set. Khi ấy lỗi dev của mô hình được chọn thường lạc quan hơn thực tế, vì bạn đã chọn theo chính nó.

> [!WARNING] Cảnh báo
> Nếu chỉ có hai tập và bạn chỉnh mô hình theo "test set", bạn đang overfit vào tập đó mà không hay. Tập ấy thực chất là dev set, hãy gọi đúng tên để không tưởng rằng mình có đánh giá khách quan.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tên đúng cho tập dùng để chọn mô hình là dev set, và cách chia khi đó là train/dev. Không nên gọi là "train-dev set", vì thuật ngữ này thường chỉ một tập khác, dùng khi phân tích data mismatch.

## 7. Ví dụ minh họa

Giả sử một nhóm làm mô hình phân loại ảnh lỗi sản phẩm. Ảnh rõ nét, người kiểm tra gần như không sai, nên Bayes error xem như gần 0%. Mô hình đầu tiên có lỗi train 15% và lỗi dev 30%.

**Bước 1: chẩn đoán.** Khoảng cách bias là $15\% - 0\% = 15\%$. Khoảng cách variance là $30\% - 15\% = 15\%$. Cả hai đều lớn (tính tay).

**Bước 2: xử lý bias trước.** Nhóm tăng số đơn vị ẩn và huấn luyện lâu hơn. Giả sử lỗi train còn 1%, lỗi dev là 12%. Lý do làm trước: khi mô hình chưa học nổi dữ liệu train thì chưa thể mong nó tổng quát hóa tốt.

**Bước 3: xử lý variance.** Khoảng cách variance giờ là $12\% - 1\% = 11\%$. Nhóm thu thập thêm ảnh và thêm chính quy hóa. Giả sử lỗi train thành 1,5% và lỗi dev còn 3%.

**Bước 4: đánh giá lại.** Lỗi train tăng nhẹ, đổi lại lỗi dev giảm mạnh. Khoảng cách variance còn 1,5%. Nếu mức này đạt yêu cầu, nhóm chốt mô hình và đo một lần trên test set.

Đoạn mã sau tự động hóa bước chẩn đoán. Tham số `nguong` là mức chênh bạn coi là đáng lo, tùy từng bài toán.

```python
def chan_doan(loi_train, loi_dev, bayes=0.0, nguong=0.02):
    ket_qua = []
    if loi_train - bayes > nguong:
        ket_qua.append("bias cao")
    if loi_dev - loi_train > nguong:
        ket_qua.append("variance cao")
    return ket_qua or ["bias và variance đều thấp"]

print(chan_doan(0.15, 0.30))
print(chan_doan(0.15, 0.16, bayes=0.14))
```

## 8. Thực hành

**Đề bài.** Giả sử bạn có 1.000.000 ảnh thu từ web và 20.000 ảnh do người dùng chụp bằng điện thoại. Sản phẩm sẽ chạy trên ảnh điện thoại.

1. Đề xuất cách tạo train, dev, test.
2. Chẩn đoán ba mô hình sau, biết Bayes error khoảng 1% và cả train lẫn dev lấy từ cùng phân phối: M1 (lỗi train 9%, dev 10%), M2 (1,5% và 9%), M3 (8% và 17%).
3. Với mỗi mô hình, nêu một hành động nên thử đầu tiên.

Lưu ý: câu 2 và 3 là tình huống giả định riêng, không dùng cách chia ở câu 1.

Tự kiểm tra:

- [ ] Dev và test của tôi cùng phân phối và giống dữ liệu khi chạy thật.
- [ ] Tôi đã so lỗi train với Bayes error, không so với 0%.
- [ ] Hành động tôi chọn khớp với chẩn đoán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** Một phương án hợp lý: lấy 20.000 ảnh điện thoại, chia 10.000 cho dev và 10.000 cho test. Dùng 1.000.000 ảnh web làm train. Dev và test nhờ vậy phản ánh đúng mục tiêu. Bạn cũng có thể chuyển một phần ảnh điện thoại vào train, miễn là dev và test vẫn đủ lớn và cùng phân phối. Vì train khác phân phối, chênh lệch giữa lỗi train và lỗi dev lúc này có thể do cả variance lẫn data mismatch.

**Câu 2 và 3** (tính tay):

| Mô hình | Khoảng cách bias | Khoảng cách variance | Chẩn đoán | Thử đầu tiên |
|---|---|---|---|---|
| M1 | 8% | 1% | Bias cao | Mạng lớn hơn |
| M2 | 0,5% | 7,5% | Variance cao | Thêm dữ liệu hoặc chính quy hóa |
| M3 | 7% | 9% | Cả hai đều cao | Mạng lớn hơn, sau đó chính quy hóa |

</details>

## 9. Những lỗi thường gặp

- **Nhầm dev set với test set**: tập nào bạn nhìn vào để chỉnh mô hình thì đó là dev set, dù bạn đặt tên là gì.
- **Nhầm lỗi train cao với bias cao**: phải so với Bayes error. Lỗi 15% trên ảnh rất mờ có thể đã gần giới hạn.
- **Nhầm bias cao với variance cao**: bias nhìn vào khoảng cách từ Bayes error đến lỗi train, variance nhìn vào khoảng cách từ lỗi train đến lỗi dev.
- **Nhầm "thêm dữ liệu" là thuốc chữa mọi bệnh**: nó chủ yếu giảm variance, hầu như không chữa được bias cao.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Vì sao có một triệu mẫu thì dev set chỉ cần chiếm khoảng 1% hoặc ít hơn?
2. Hãy giải thích bias và variance cho một người chưa học máy bằng ví dụ ôn thi.
3. Bayes error thay đổi cách bạn đọc lỗi train như thế nào?
4. Khi mô hình của bạn mắc cả hai bệnh, bạn sẽ làm gì trước và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một công ty có 1.000.000 mẫu cùng phân phối để huấn luyện mạng nơ-ron. Cách chia train/dev/test nào hợp lý nhất?

A. 60/20/20, giữ đúng tỷ lệ truyền thống  
B. 98/1/1, dành phần lớn để huấn luyện  
C. 70/0/30, bỏ dev và chọn mô hình bằng test  
D. 40/30/30, ưu tiên đánh giá thật kỹ  

**Đáp án:** B. **Giải thích:** 1% của một triệu là 10.000 mẫu, đủ để so sánh mô hình và đánh giá cuối. A và D lấy quá nhiều dữ liệu khỏi huấn luyện. C dùng test để chọn mô hình nên mất đánh giá khách quan.

### Câu 2

Trong ba tập train, dev và test, dev set được dùng chủ yếu để làm gì?

A. Học các tham số W và b của mạng bằng gradient descent  
B. Đưa ra ước lượng khách quan sau khi đã chốt mô hình  
C. So sánh các mô hình và chọn siêu tham số  
D. Bổ sung dữ liệu huấn luyện khi train set quá nhỏ  

**Đáp án:** C. **Giải thích:** dev set là nơi thử và chọn. A là vai trò của train set. B là vai trò của test set. D sai vì nếu đem dev đi huấn luyện thì nó không còn đánh giá được dữ liệu chưa thấy.

### Câu 3

Một bộ phân loại ảnh có lỗi train 1% và lỗi dev 11%. Bayes error gần 0% và hai tập cùng phân phối. Chẩn đoán nào đúng?

A. Variance cao  
B. Bias cao, variance thấp  
C. Cả bias và variance đều cao  
D. Cả bias và variance đều thấp  

**Đáp án:** A. **Giải thích:** lỗi train chỉ cách Bayes error 1 điểm phần trăm, còn lỗi dev cao hơn lỗi train 10 điểm. Đây là overfitting. B và C sai vì bias không đáng kể. D sai vì khoảng cách giữa train và dev lớn.

### Câu 4

Trên một bộ ảnh rất mờ, Bayes error khoảng 14%. Mô hình có lỗi train 15% và lỗi dev 16%, hai tập cùng phân phối. Nhận định nào đúng nhất?

A. Bias cao, vì lỗi train lên tới 15%  
B. Variance cao, vì lỗi dev lớn hơn lỗi train  
C. Cả hai đều cao, vì hai lỗi đều trên 10%  
D. Bias và variance đều thấp  

**Đáp án:** D. **Giải thích:** khoảng cách bias là 1 điểm phần trăm và khoảng cách variance cũng là 1 điểm. A và C bỏ qua mốc Bayes error. B sai vì chênh lệch nhỏ giữa train và dev chưa phải variance cao.

### Câu 5

Mô hình của bạn có bias cao. Những hành động nào trực tiếp nhắm vào vấn đề này? (chọn nhiều)

A. Tăng số lớp ẩn hoặc số đơn vị ẩn  
B. Thu thập thêm dữ liệu cùng loại để huấn luyện  
C. Huấn luyện lâu hơn hoặc dùng thuật toán tối ưu tốt hơn  
D. Tăng cường độ chính quy hóa để kìm mô hình lại  

**Đáp án:** A, C. **Giải thích:** A tăng khả năng biểu diễn, C giúp mô hình khớp dữ liệu train tốt hơn. B chủ yếu giảm variance. D thường làm bias tăng thêm.

### Câu 6

Đúng hay sai: Dev set và test set nên đến từ cùng một phân phối, còn train set có thể đến từ phân phối khác để tận dụng thêm dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** dev là mục tiêu bạn tối ưu theo, test đo việc đạt mục tiêu đó, nên hai tập phải giống nhau về phân phối. Train được phép khác, nhưng cần để ý ảnh hưởng của data mismatch.

### Câu 7

Giả sử bạn An chỉ chia dữ liệu thành hai phần là train và test, rồi thử nhiều mô hình và giữ mô hình có lỗi test thấp nhất. Nhận định nào đúng?

A. Lỗi test đó vẫn là ước lượng khách quan vì mô hình không học tham số từ test  
B. Tập test ấy thực chất đang đóng vai dev set  
C. Cách làm này chỉ có vấn đề khi train set và test set khác phân phối  
D. Tập test ấy nên được gộp vào train set sau mỗi lần thử một mô hình  

**Đáp án:** B. **Giải thích:** tập dùng để chọn mô hình là dev set, và lỗi trên nó thường lạc quan. A sai vì việc chọn mô hình cũng làm thông tin của test lọt vào quyết định. C sai vì vấn đề vẫn có khi cùng phân phối. D làm mất luôn dữ liệu để đánh giá.

### Câu 8

Tự luận ngắn: Một mô hình có lỗi train 15%, lỗi dev 30%, Bayes error gần 0%, hai tập cùng phân phối. Hãy chẩn đoán và nêu hướng xử lý.

**Đáp án:** Mô hình có cả bias cao (lỗi train cách Bayes error 15 điểm phần trăm) và variance cao (lỗi dev cao hơn lỗi train 15 điểm). Nên giảm bias bằng mạng lớn hơn, huấn luyện lâu hơn hoặc tối ưu tốt hơn, rồi giảm variance bằng thêm dữ liệu hoặc chính quy hóa và đo lại cả hai lỗi sau mỗi thay đổi.

## 12. Tóm tắt kiến thức

- Train set để học tham số, dev set để chọn mô hình, test set để đánh giá cuối.
- Dữ liệu nhỏ có thể chia 60/20/20. Dữ liệu hàng triệu mẫu có thể chia 98/1/1 hoặc 99,5/0,25/0,25.
- Dev và test phải cùng phân phối, train có thể khác.
- Lỗi train so với Bayes error cho biết bias. Lỗi dev so với lỗi train cho biết variance.
- Bias cao: mạng lớn hơn, train lâu hơn, tối ưu tốt hơn. Variance cao: thêm dữ liệu, chính quy hóa.
- Trong học sâu, mạng lớn hơn và nhiều dữ liệu hơn giúp giảm bớt sự đánh đổi giữa bias và variance.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: bias-variance decomposition, Bayes error rate, cross-validation, data mismatch, sách Deep Learning của Goodfellow, Bengio và Courville.

## 14. Bài học tiếp theo

[Chính quy hóa: L2, dropout và cách khác](./02-chinh-quy-hoa-l2-dropout-va-cach-khac.md)

Bạn đã biết cách phát hiện variance cao, bài tiếp theo trình bày các công cụ cụ thể để giảm nó.
