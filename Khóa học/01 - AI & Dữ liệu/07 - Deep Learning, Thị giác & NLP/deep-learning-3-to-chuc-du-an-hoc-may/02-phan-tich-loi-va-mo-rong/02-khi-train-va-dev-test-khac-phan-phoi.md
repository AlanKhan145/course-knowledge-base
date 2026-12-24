---
id: "dl3--06"
title: "Khi train và dev/test khác phân phối"
description: "Sau bài này bạn biết chia dữ liệu khi có nhiều nguồn khác nhau, dùng tập training-dev để chẩn đoán lỗi và xử lý data mismatch."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "data-mismatch", "training-dev", "du-lieu-tong-hop"]
objectives:
  - "Vận dụng cách chia train, dev, test khi dữ liệu đến từ nhiều phân phối"
  - "Giải thích vai trò của tập training-dev trong việc tách variance khỏi data mismatch"
  - "Phân loại vấn đề bias, variance, data mismatch và overfit tập dev từ các mức lỗi"
  - "Liệt kê cách giảm data mismatch và rủi ro của dữ liệu tổng hợp"
prerequisites:
  - "Bài trước: Phân tích lỗi và dữ liệu gán nhãn sai"
assessment: true
---

# Khi train và dev/test khác phân phối

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu huấn luyện dồi dào thường không giống dữ liệu mà sản phẩm thực sự gặp. Bài này chỉ cách chia tập, đọc lỗi và thu hẹp khoảng cách đó.

## 1. Tổng quan

Mạng học sâu cần rất nhiều dữ liệu có nhãn. Vì vậy nhiều nhóm gom mọi dữ liệu tìm được vào tập huấn luyện, kể cả dữ liệu có **distribution** (phân phối) khác với dev và test, hoặc không phản ánh đúng những gì mô hình sẽ gặp. Cách làm này có ích, nhưng mô hình có thể tổng quát hóa kém trên dữ liệu thực tế và việc đọc lỗi cũng khó hơn. Bài này nối tiếp phần phân tích lỗi: lỗi không chỉ đến từ mô hình mà còn từ sự lệch nhau giữa các tập.

## 2. Mục tiêu học tập

- [ ] Vận dụng cách chia train, dev, test khi dữ liệu đến từ nhiều phân phối.
- [ ] Giải thích vai trò của tập training-dev trong việc tách variance khỏi data mismatch.
- [ ] Phân loại vấn đề bias, variance, data mismatch và overfit tập dev từ các mức lỗi.
- [ ] Liệt kê cách giảm data mismatch và rủi ro của dữ liệu tổng hợp.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước [Phân tích lỗi và dữ liệu gán nhãn sai](./01-phan-tich-loi-va-du-lieu-gan-nhan-sai.md). Hai khái niệm cần nhớ:

- **Dev set** dùng để so sánh và chọn mô hình. **Test set** dùng để đánh giá cuối cùng.
- **Bias** thể hiện qua khoảng cách giữa lỗi huấn luyện và lỗi cấp độ con người. **Variance** là mức mô hình kém đi khi gặp dữ liệu mới.

## 4. Thử đoán trước

1. Bạn có 200.000 ảnh từ web và 10.000 ảnh từ ứng dụng của mình. Tập dev nên lấy từ đâu?
2. Lỗi huấn luyện là 1%, lỗi dev là 10%. Có chắc mô hình bị variance cao không?
3. Bạn chỉ có 1 giờ tiếng ồn xe hơi để trộn vào 10.000 giờ giọng nói sạch. Điều gì có thể xảy ra?

## 5. Kiến thức cốt lõi

### 5.1. Dev và test phải là dữ liệu bạn quan tâm

Giả sử bạn làm ứng dụng di động cho phép người dùng tải ảnh lên, và cần nhận diện ảnh có mèo hay không. Bạn có hai nguồn:

| Nguồn | Đặc điểm | Số lượng |
|---|---|---|
| Ảnh từ ứng dụng (dữ liệu mong muốn) | Ít chuyên nghiệp, bố cục chưa tốt, có thể mờ | 10.000 |
| Ảnh từ web | Độ phân giải cao, chụp chuyên nghiệp | 200.000 |

Ảnh đúng loại thì quá ít, ảnh nhiều thì lại không đúng loại.

**Phương án 1: trộn rồi chia ngẫu nhiên.** Gộp 210.000 ảnh, lấy 205.000 cho train, 2.500 cho dev và 2.500 cho test. Ba tập có cùng phân phối và dễ quản lý. Nhưng trong 2.500 ảnh dev, trung bình chỉ khoảng 119 ảnh đến từ ứng dụng, vì $2500 \times \frac{10000}{210000} \approx 119$. Phần còn lại là ảnh web, nên nhóm sẽ tối ưu cho ảnh web. Không nên làm theo cách này.

**Phương án 2: dev và test chỉ gồm ảnh ứng dụng.**

| Tập | Ảnh web | Ảnh ứng dụng | Tổng |
|---|---|---|---|
| Train | 200.000 | 5.000 | 205.000 |
| Dev | 0 | 2.500 | 2.500 |
| Test | 0 | 2.500 | 2.500 |

Nhược điểm là train có phân phối khác dev và test. Bù lại, mọi cải tiến trên dev đều nhắm đúng dữ liệu thực tế, nên về lâu dài cho kết quả tốt hơn. Đây là lựa chọn nên dùng.

### 5.2. Cùng nguyên tắc cho bài toán giọng nói

Bạn phát triển gương chiếu hậu thông minh điều khiển bằng giọng nói để hỗ trợ dẫn đường. Bạn có 500.000 câu thoại từ nguồn khác (loa thông minh, bàn phím giọng nói, dữ liệu mua từ nhà cung cấp) và chỉ 20.000 câu thu từ gương, trong đó nhiều câu hỏi đường và đọc địa chỉ.

| Cách chia | Train | Dev | Test | Nhận xét |
|---|---|---|---|---|
| Chỉ dùng dữ liệu gương | Lấy từ 20.000 câu | Lấy từ 20.000 câu | Lấy từ 20.000 câu | Train quá nhỏ, mô hình học kém |
| Kết hợp hai nguồn | 500.000 nguồn khác và 10.000 gương | 5.000 gương | 5.000 gương | Train 510.000 câu, dev và test đúng thực tế |

Để train khác phân phối là hợp lý khi hai điều cùng đúng: bạn có thêm nhiều dữ liệu huấn luyện, và dev/test vẫn phản ánh đúng dữ liệu thực tế.

### 5.3. Vì sao không so thẳng lỗi train với lỗi dev

Khi train và dev cùng phân phối, lỗi huấn luyện nhỏ mà lỗi dev lớn cho thấy **variance** cao. Khi hai tập khác phân phối, từ train sang dev có hai thứ thay đổi cùng lúc:

1. Mô hình chưa từng thấy dữ liệu dev.
2. Dữ liệu dev thuộc phân phối khác.

Lỗi dev cao có thể chỉ vì dev khó hơn, không phải vì thuật toán tổng quát hóa kém. So hai con số không tách được hai nguyên nhân.

### 5.4. Tập training-dev

**Training-dev set** là một phần cắt ra từ dữ liệu huấn luyện, cùng phân phối với train nhưng không dùng để huấn luyện.

```mermaid
flowchart LR
    A["Nguồn dồi dào và một phần dữ liệu thực tế"] --> B["Dữ liệu huấn luyện gộp"]
    B --> C["Train"]
    B --> D["Training-dev"]
    E["Phần dữ liệu thực tế còn lại"] --> F["Dev"]
    E --> G["Test"]
```

Nhờ vậy, mỗi bước chuyển chỉ thay đổi một yếu tố. Từ train sang training-dev, dữ liệu trở thành chưa thấy nhưng phân phối giữ nguyên. Từ training-dev sang dev, dữ liệu vẫn chưa thấy nhưng phân phối đổi.

### 5.5. Đọc các khoảng chênh lệch

| Khoảng chênh | Đo điều gì |
|---|---|
| Lỗi con người đến lỗi train | **Avoidable bias** (bias tránh được) |
| Lỗi train đến lỗi training-dev | Variance |
| Lỗi training-dev đến lỗi dev | **Data mismatch** (lệch dữ liệu) |
| Lỗi dev đến lỗi test | Mức overfit tập dev |

Ba trường hợp điển hình, lấy lỗi con người là 0%:

| Train | Training-dev | Dev | Chẩn đoán |
|---|---|---|---|
| 10% | 11% | 12% | Bias cao: chưa làm tốt ngay trên dữ liệu đã học |
| 1% | 9% | 10% | Variance cao: kém trên dữ liệu mới dù cùng phân phối |
| 1% | 1,5% | 10% | Data mismatch: ổn trên training-dev, kém trên dev |

Nếu lỗi dev thấp nhưng lỗi test cao, mô hình đã **overfit** tập dev. Cách xử lý là tăng kích thước tập dev.

## 6. Giải thích chi tiết

### Bảng phân tích hai chiều

Có thể xếp các mức lỗi thành bảng: cột là phân phối dữ liệu, hàng là kiểu đánh giá. Ví dụ với gương chiếu hậu:

| Kiểu đánh giá | Giọng nói tổng hợp nhiều nguồn | Giọng nói thu từ gương |
|---|---|---|
| Lỗi cấp độ con người | Mốc để đo bias | Cho biết dữ liệu gương khó đến đâu |
| Lỗi trên dữ liệu đã huấn luyện | Lỗi train | Lỗi trên các câu gương có trong train |
| Lỗi trên dữ liệu chưa huấn luyện | Lỗi training-dev | Lỗi dev và test |

Đọc theo cột thứ nhất từ trên xuống, bạn thấy avoidable bias rồi variance. Đi từ lỗi training-dev sang lỗi dev, bạn thấy data mismatch. Các ô còn lại giúp kiểm tra chéo: nếu con người cũng sai nhiều hơn trên dữ liệu gương, thì dữ liệu gương vốn khó hơn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu đặt bốn tập train, training-dev, dev, test làm trục ngang, còn "đã huấn luyện" và "chưa huấn luyện" làm trục dọc, khiến hai trục trùng ý nhau. Bảng chuẩn dùng trục ngang là phân phối dữ liệu, như bảng trên.

### Giảm data mismatch

Không có cách làm hoàn toàn hệ thống. Quy trình nên thử:

1. **Phân tích lỗi thủ công** để tìm điểm khác nhau giữa train và dev. Chỉ xem dev, không xem test, để tránh chỉnh mô hình theo test. Chẳng hạn, dev của gương có nhiều tiếng ồn xe hơn train, hoặc hệ thống hay nghe sai số nhà vì dev nhiều câu dẫn đường.
2. **Thu thập thêm dữ liệu giống dev/test**, như âm thanh ghi trong xe, hoặc nhiều mẫu người đọc số.
3. **Tổng hợp dữ liệu** khi không thu thập đủ dữ liệu thật.
4. **Kiểm soát overfit** vào tập dữ liệu tổng hợp hạn chế.

Ngoài ra có thể thử **transfer learning** (học chuyển giao) nếu có một tập dữ liệu tương tự, hoặc **fine-tuning** (tinh chỉnh) mô hình trên dữ liệu gần giống dev/test hơn. Dữ liệu dùng để huấn luyện hay tinh chỉnh không được trùng với các mẫu đang nằm trong dev và test.

### Tổng hợp dữ liệu nhân tạo

**Artificial data synthesis** (tổng hợp dữ liệu nhân tạo) là tạo mẫu mới để train giống dev hơn. Với âm thanh, lấy bản ghi sạch câu "The quick brown fox jumps over the lazy dog", cộng bản ghi tiếng ồn trong xe, được câu đó như thể nói trong xe đang chạy. Có thể thêm **reverberation** (tiếng vang) của khoang xe.

```python
import numpy as np

def tron_tieng_on(giong_sach, tieng_on, he_so, rng):
    """Cộng một đoạn nhiễu lấy ngẫu nhiên vào giọng nói (mảng 1 chiều)."""
    n = len(giong_sach)
    bat_dau = rng.integers(0, len(tieng_on) - n + 1)
    doan_on = tieng_on[bat_dau:bat_dau + n]
    return giong_sach + he_so * doan_on
```

Hàm này giả định đoạn nhiễu dài ít nhất bằng câu nói và hai tín hiệu cùng tần số lấy mẫu.

> [!WARNING] Cảnh báo
> Giả sử bạn có 10.000 giờ giọng sạch nhưng chỉ 1 giờ tiếng ồn xe. Lặp 1 giờ đó 10.000 lần có thể khiến mô hình overfit vào đúng loại ồn ấy. Tai người khó nhận ra, vì âm thanh tổng hợp nghe vẫn thật. Hãy thu nhiều mẫu ồn khác nhau.

Với hình ảnh, có thể dùng đồ họa máy tính tạo ảnh xe hơi cho hệ thống xe tự lái. Nếu trò chơi hay bộ dựng hình chỉ có 20 kiểu xe, mô hình có thể học thuộc 20 kiểu đó thay vì nhận diện xe nói chung. Ảnh trông chân thực chưa bảo đảm đủ đa dạng.

### Có nên luôn dùng hết dữ liệu?

Không phải lúc nào cũng nên. Dữ liệu không phù hợp có thể hại nhiều hơn lợi, ví dụ khi nhãn được gán theo quy ước khác, hoặc đầu vào thiếu thông tin cần để đoán nhãn. Một mạng quá nhỏ cũng có thể phải dành năng lực cho những kiểu dữ liệu bạn không cần.

> [!TIP] Mẹo
> Trước khi gộp một nguồn mới, hãy xem tay một số mẫu và hỏi: con người có gán nhãn đúng được từ đầu vào này, theo cùng quy ước với dữ liệu thật không? Sau đó so lỗi dev khi có và không có nguồn đó.

## 7. Ví dụ minh họa

Giả sử nhóm gương chiếu hậu đo được: lỗi con người trên dữ liệu gương 1%, lỗi train 2%, lỗi training-dev 3%, lỗi dev 11%, lỗi test 11,4%. Giả thiết thêm rằng lỗi con người trên nguồn huấn luyện cũng khoảng 1%.

1. **Bias:** $2\% - 1\% = 1\%$. Khoảng này nhỏ, nên chưa cần ưu tiên mô hình lớn hơn.
2. **Variance:** $3\% - 2\% = 1\%$. Mô hình tổng quát hóa ổn trong cùng phân phối, nên thêm dữ liệu cùng loại hay tăng điều chuẩn không phải việc đầu tiên.
3. **Data mismatch:** $11\% - 3\% = 8\%$. Đây là khoảng lớn nhất.
4. **Overfit dev:** $11{,}4\% - 11\% = 0{,}4\%$. Chưa đáng lo.
5. **Hành động:** đọc và nghe các câu dev bị sai, ghi nhóm nguyên nhân như tiếng ồn xe hay số nhà. Nhóm nào chiếm nhiều thì thu thập hoặc tổng hợp dữ liệu cho nhóm đó trước.
6. **Kiểm tra lại:** huấn luyện lại và đo đủ cả năm mức lỗi, vì đổi dữ liệu train có thể làm bias hoặc variance thay đổi.

## 8. Thực hành

Giả sử bạn làm ứng dụng nhận diện bệnh trên lá cây. Bạn có 80.000 ảnh sách hướng dẫn chụp trong phòng và 6.000 ảnh người dùng chụp ngoài vườn. Lỗi con người khoảng 2% trên cả hai loại.

- [ ] Đề xuất cách chia train, training-dev, dev, test với số lượng cụ thể.
- [ ] Với lỗi train 3%, training-dev 4%, dev 15%, test 15,5%, hãy tính từng khoảng chênh và chẩn đoán.
- [ ] Nêu hai hành động ưu tiên và một rủi ro cần tránh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Cách chia (một phương án hợp lý):** dành 2.000 ảnh vườn cho dev, 2.000 cho test. Gộp 80.000 ảnh sách với 2.000 ảnh vườn còn lại thành 82.000 ảnh, cắt ngẫu nhiên 2.000 làm training-dev, còn 80.000 để train. Các con số khác vẫn được, miễn dev và test chỉ gồm ảnh vườn và training-dev cùng phân phối với train.

**Chẩn đoán:** bias tránh được 1%, variance 1%, data mismatch 11%, chênh dev và test 0,5%. Vấn đề chính là data mismatch.

**Hành động:** xem các ảnh dev bị sai để tìm khác biệt như ánh sáng, nền, độ mờ; rồi thu thêm ảnh vườn hoặc biến đổi ảnh sách cho giống hơn.

**Rủi ro:** ghép mọi lá vào vài nền vườn giống nhau khiến mô hình overfit vào các nền đó. Cũng không được đưa ảnh dev, test vào train.

</details>

## 9. Những lỗi thường gặp

- **Nhầm data mismatch với variance:** variance lộ ra giữa train và training-dev, còn mismatch lộ ra giữa training-dev và dev.
- **Nhầm training-dev với dev:** training-dev lấy từ phân phối huấn luyện để chẩn đoán; dev lấy từ phân phối thực tế để chọn mô hình.
- **Nhầm "cùng phân phối ở cả ba tập" với "chia tốt":** trộn hết rồi chia có thể làm dev gần như không còn dữ liệu bạn quan tâm. Điều bắt buộc là dev và test cùng phân phối đích.
- **Nhầm nhiều mẫu tổng hợp với đa dạng:** số mẫu lớn nhưng chỉ dựa trên một đoạn ồn hay vài kiểu xe thì vẫn nghèo thông tin.

## 10. Giải thích bằng lời của bạn

1. Vì sao nên để dev và test chỉ gồm dữ liệu thực tế, dù train phải khác phân phối?
2. Tập training-dev tách được hai nguyên nhân gây lỗi bằng cách nào?
3. Trong dự án bạn biết, dữ liệu dễ kiếm khác dữ liệu thực tế ở điểm nào?
4. Bạn sẽ kiểm tra độ đa dạng của dữ liệu tổng hợp ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm có rất nhiều ảnh từ web và ít ảnh do người dùng ứng dụng chụp. Sản phẩm chỉ xử lý ảnh người dùng chụp. Nên chia dữ liệu thế nào?

A. Trộn hai nguồn rồi chia ngẫu nhiên để ba tập có cùng phân phối  
B. Dev và test lấy từ ảnh người dùng, train gồm ảnh web và phần ảnh người dùng còn lại  
C. Train chỉ gồm ảnh người dùng, dev và test lấy từ ảnh web chất lượng cao  
D. Train và dev lấy từ ảnh web, chỉ riêng test lấy từ ảnh người dùng  

**Đáp án:** B. **Giải thích:** dev và test phải phản ánh dữ liệu đích, còn train được phép mở rộng bằng ảnh web. A khiến dev chủ yếu là ảnh web. C đánh giá sai loại dữ liệu. D làm dev và test khác phân phối, nên chọn mô hình theo một mục tiêu rồi chấm theo mục tiêu khác.

### Câu 2

Tập training-dev có đặc điểm nào?

A. Cùng phân phối với dev và được dùng để cập nhật trọng số  
B. Cùng phân phối với test và được dùng để báo cáo kết quả cuối  
C. Cùng phân phối với train nhưng không dùng để huấn luyện  
D. Gồm các mẫu train mà mô hình đã dự đoán sai ở lần chạy trước  

**Đáp án:** C. **Giải thích:** nó cho biết mô hình làm thế nào trên dữ liệu chưa thấy nhưng cùng phân phối. A và B sai về phân phối và mục đích. D không phải mẫu chưa thấy, cũng không đại diện cho phân phối huấn luyện.

### Câu 3

Lỗi con người là 1%, lỗi train 2%, lỗi training-dev 10%, lỗi dev 11%. Vấn đề chính là gì?

A. Bias tránh được cao  
B. Data mismatch lớn  
C. Overfit tập dev  
D. Variance cao  

**Đáp án:** D. **Giải thích:** khoảng train đến training-dev là 8%, lớn nhất. Bias tránh được chỉ 1%, mismatch chỉ 1%. Overfit dev cần so lỗi dev với lỗi test.

### Câu 4

Những cách nào hợp lý để giảm data mismatch? (chọn nhiều)

A. Phân tích lỗi trên dev để tìm điểm khác với train  
B. Chuyển bớt dữ liệu thực tế khỏi dev và thay bằng dữ liệu giống train  
C. Thu thập thêm dữ liệu huấn luyện giống với dev  
D. Tổng hợp dữ liệu huấn luyện từ nhiều mẫu nhiễu khác nhau  

**Đáp án:** A, C, D. **Giải thích:** A xác định khác biệt, C và D đưa train lại gần phân phối đích. B chỉ làm thước đo dễ hơn và không còn phản ánh thực tế, mô hình không tốt lên.

### Câu 5

Đúng hay sai: Khi train và dev khác phân phối, lỗi dev cao hơn lỗi train rất nhiều là đủ để kết luận mô hình bị variance cao.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** khoảng chênh này trộn hai yếu tố là dữ liệu chưa thấy và phân phối khác. Cần lỗi trên tập training-dev để tách chúng.

### Câu 6

Giả sử gộp 9.000 ảnh ứng dụng với 171.000 ảnh web rồi chia ngẫu nhiên. Tập dev có 3.000 ảnh. Trung bình có bao nhiêu ảnh ứng dụng trong dev?

A. Khoảng 150  
B. Khoảng 158  
C. Khoảng 300  
D. Khoảng 2.850  

**Đáp án:** A. **Giải thích:** ảnh ứng dụng chiếm $9000 / 180000 = 5\%$, và $5\%$ của 3.000 là 150. B chia 9.000 cho riêng 171.000. C ứng với tỉ lệ 10%. D là số ảnh web trong dev.

### Câu 7

Câu hỏi tự luận: Giả sử bạn tạo dữ liệu giọng nói bằng cách lặp một đoạn ồn xe rất ngắn lên hàng nghìn giờ giọng sạch. Rủi ro là gì và khắc phục thế nào?

**Đáp án:** Mô hình có thể overfit vào đúng đoạn ồn được lặp lại và làm kém khi gặp tiếng ồn khác ngoài thực tế, dù dữ liệu nghe vẫn tự nhiên. Nên thu nhiều mẫu ồn từ các xe và điều kiện khác nhau, rồi đánh giá trên dữ liệu thật trong dev.

### Câu 8

Lỗi train, training-dev và dev đều thấp và gần nhau, nhưng lỗi test cao hơn nhiều. Dev và test được lấy từ cùng một phân phối. Bước hợp lý là gì?

A. Tổng hợp thêm tiếng ồn cho train vì đây là dấu hiệu data mismatch  
B. Dùng mạng lớn hơn vì đây là dấu hiệu bias tránh được  
C. Tăng kích thước tập dev vì mô hình có thể đã overfit dev  
D. Đưa tập test vào train để mô hình quen với các mẫu đó  

**Đáp án:** C. **Giải thích:** khoảng cách lớn giữa dev và test cùng phân phối cho thấy overfit dev. A nhầm với khoảng training-dev đến dev. B không phù hợp vì lỗi train đã thấp. D làm test mất giá trị đánh giá.

## 12. Tóm tắt kiến thức

- Dev và test phải cùng phân phối và phản ánh dữ liệu thực tế; train có thể khác để có thêm dữ liệu.
- Khi train khác dev, dùng tập training-dev để tách variance khỏi data mismatch.
- Các khoảng chênh lần lượt đo bias tránh được, variance, data mismatch và mức overfit dev.
- Giảm mismatch bằng phân tích lỗi, thu thập thêm dữ liệu giống dev, tổng hợp dữ liệu, học chuyển giao hoặc tinh chỉnh.
- Dữ liệu tổng hợp phải đa dạng; không phải nguồn dữ liệu nào cũng nên dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên đọc thêm: sách Machine Learning Yearning của Andrew Ng; các khái niệm distribution shift, domain adaptation và data augmentation.

## 14. Bài học tiếp theo

Tiếp tục với [Học chuyển giao và học đa tác vụ](./03-hoc-chuyen-giao-va-hoc-da-tac-vu.md). Bài đó giải thích cách tận dụng dữ liệu của một tác vụ khác khi dữ liệu cho tác vụ chính còn ít.
