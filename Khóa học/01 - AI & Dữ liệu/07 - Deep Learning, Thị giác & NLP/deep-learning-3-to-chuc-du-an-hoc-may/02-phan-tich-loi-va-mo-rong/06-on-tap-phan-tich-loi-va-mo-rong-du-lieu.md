---
id: "dl3--10"
title: "Ôn tập: Phân tích lỗi và mở rộng dữ liệu"
description: "Ôn lại thuật ngữ và tự kiểm tra khả năng phân tích lỗi, xử lý dữ liệu lệch phân phối, chọn giữa học chuyển giao, học đa tác vụ và học đầu cuối."
order: 6
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "phan-tich-loi", "data-mismatch", "hoc-chuyen-giao", "end-to-end"]
objectives:
  - "Vận dụng phân tích lỗi để ước lượng mức cải thiện tối đa của từng hướng và chọn việc ưu tiên"
  - "Phân biệt bias tránh được, variance, data mismatch và overfitting tập dev từ các con số lỗi"
  - "So sánh học chuyển giao, học đa tác vụ và học sâu end-to-end, nêu điều kiện dùng từng cách"
  - "Giải thích cách xử lý nhãn sai và cách tổng hợp dữ liệu nhân tạo an toàn"
prerequisites:
  - "Bài trước: Tình huống mô phỏng: điều phối một dự án học máy"
assessment: true
---

# Ôn tập: Phân tích lỗi và mở rộng dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các công cụ giúp trả lời câu hỏi "nên làm gì tiếp theo" khi mô hình chưa đạt yêu cầu. Bạn ôn thuật ngữ, xem lời giải mẫu và tự làm đề kiểm tra.

## 1. Tổng quan

Module này xoay quanh việc dùng thời gian đúng chỗ. Một nhóm có thể mất vài tháng cho một hướng cải tiến, rồi nhận ra nó chỉ giảm được một phần rất nhỏ của lỗi. Vài giờ phân tích lỗi thường đủ để tránh chuyện đó.

Các nội dung chính gồm:

- Phân tích lỗi, nhãn sai và nguyên tắc xây hệ thống đầu tiên thật nhanh.
- Trường hợp tập huấn luyện khác phân phối với dev/test, tập training-dev và tổng hợp dữ liệu.
- Học chuyển giao và học đa tác vụ.
- Học sâu end-to-end, cùng lời khuyên nghề nghiệp từ Ruslan Salakhutdinov.

Bài ôn giúp bạn nối các mảnh này thành một quy trình ra quyết định. Hãy tự trả lời từng câu trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Tính được trần cải thiện của một loại lỗi và xếp thứ tự ưu tiên.
- [ ] Đọc các mức lỗi để chẩn đoán bias, variance, data mismatch hay overfitting tập dev.
- [ ] Chọn được giữa học chuyển giao, học đa tác vụ, end-to-end và hệ thống nhiều bước.
- [ ] Giải thích được khi nào cần sửa nhãn và rủi ro của dữ liệu tổng hợp.

## 3. Kiến thức cần chuẩn bị

Nếu vướng ở phần nào, hãy đọc lại bài tương ứng:

- [Phân tích lỗi và dữ liệu gán nhãn sai](./01-phan-tich-loi-va-du-lieu-gan-nhan-sai.md)
- [Khi train và dev/test khác phân phối](./02-khi-train-va-dev-test-khac-phan-phoi.md)
- [Học chuyển giao và học đa tác vụ](./03-hoc-chuyen-giao-va-hoc-da-tac-vu.md)
- [Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov](./04-hoc-sau-end-to-end-va-loi-khuyen-tu-ruslan.md)
- Bài trước: [Tình huống mô phỏng: điều phối một dự án học máy](./05-tinh-huong-mo-phong-dieu-phoi-mot-du-an-hoc-may.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Xây hệ thống đầu tiên nhanh"] --> B["Chẩn đoán bias, variance, mismatch"]
    B --> C["Phân tích lỗi thủ công"]
    C --> D["Sửa nhãn sai"]
    C --> E["Thu thập hoặc tổng hợp dữ liệu"]
    B --> F["Thiếu dữ liệu cho tác vụ mới"]
    F --> G["Học chuyển giao"]
    B --> H["Chọn kiến trúc hệ thống"]
    H --> I["Học đa tác vụ"]
    H --> J["End-to-end hoặc nhiều bước"]
```

Mọi việc bắt đầu từ một hệ thống đơn giản chạy được, vì có nó mới có lỗi để đo. Các mức lỗi cho biết vấn đề nằm ở nhóm nào. Phân tích lỗi thủ công chỉ ra việc cụ thể cần làm, như sửa nhãn hoặc bổ sung dữ liệu. Khi dữ liệu của tác vụ hạn chế hoặc hệ thống có nhiều đầu ra, bạn cân nhắc các kỹ thuật ở nhánh còn lại.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Error analysis** (phân tích lỗi) | Xem thủ công các mẫu mô hình làm sai để tìm hướng cải thiện | Xem khoảng 100 ảnh dev bị phân loại sai |
| **Ceiling** (trần cải thiện) | Mức giảm lỗi tối đa nếu giải quyết hết một loại lỗi | Lỗi 10%, chó chiếm 5% số lỗi: tốt nhất còn 9,5% |
| **Incorrectly labeled** (nhãn sai) | Nhãn trong dữ liệu bị con người gán sai | Ảnh chó mang nhãn $y=1$ (mèo) |
| **Mislabeled** (mô hình gán sai) | Trong khóa này: mô hình dự đoán khác với nhãn đúng | Mô hình gọi chó là mèo |
| **Random errors** (lỗi ngẫu nhiên) | Nhãn sai không theo quy luật; học sâu chịu được khá tốt | Người gán nhãn bấm nhầm vài ảnh |
| **Systematic errors** (lỗi hệ thống) | Nhãn sai lặp lại theo quy luật, khiến mô hình học sai | Mọi chó trắng bị gán là mèo |
| **Build quickly, then iterate** (làm nhanh rồi lặp) | Đặt mục tiêu, dựng hệ thống đầu tiên, rồi cải tiến theo phân tích | Đặt dev/test và chỉ số, huấn luyện bản đơn giản |
| **Human-level error** (lỗi cấp con người) | Mốc tham chiếu để đánh giá mô hình còn kém bao nhiêu | Người sai gần 0% khi nhìn ảnh mèo |
| **Avoidable bias** (bias tránh được) | Khoảng cách giữa lỗi huấn luyện và lỗi cấp con người | Người 0%, huấn luyện 10% |
| **Variance** (phương sai) | Khoảng cách giữa lỗi training-dev và lỗi huấn luyện | Huấn luyện 1%, training-dev 9% |
| **Training-dev set** (tập huấn luyện-phát triển) | Phần dữ liệu cùng phân phối với tập huấn luyện nhưng không dùng để huấn luyện | Tách riêng một phần dữ liệu web |
| **Data mismatch** (lệch phân phối) | Lỗi tăng do dev khác phân phối với tập huấn luyện | Training-dev 1,5%, dev 10% |
| **Overfitting dev set** (quá khớp tập dev) | Lỗi dev thấp nhưng lỗi test cao | Cách khắc phục: tăng kích thước dev |
| **Artificial data synthesis** (tổng hợp dữ liệu) | Tạo dữ liệu mô phỏng cho giống dev/test | Trộn giọng nói sạch với tiếng ồn xe |
| **Transfer learning** (học chuyển giao) | Dùng kiến thức học từ tác vụ A cho tác vụ B | Từ nhận diện ảnh sang đọc X-quang |
| **Pre-training** (tiền huấn luyện) | Huấn luyện trước trên tập lớn của tác vụ A | Huấn luyện trên ImageNet |
| **Fine-tuning** (tinh chỉnh) | Huấn luyện tiếp mô hình đã có trên dữ liệu tác vụ mới | Thay lớp cuối rồi huấn luyện lại |
| **Multi-task learning** (học đa tác vụ) | Một mạng học đồng thời nhiều tác vụ | Nhận diện người, xe, biển dừng, đèn giao thông |
| **End-to-end deep learning** (học sâu đầu cuối) | Một mạng ánh xạ thẳng từ đầu vào thô đến đầu ra | Âm thanh thành văn bản |
| **Hand-designed components** (thành phần thiết kế tay) | Đặc trưng, bước trung gian hoặc quy tắc do con người đặt ra | MFCC, **phoneme** (âm vị) |
| **Unsupervised learning** (học không giám sát) | Học từ dữ liệu không có nhãn | **GAN** (mạng đối sinh), **VAE** (bộ tự mã hóa biến phân) |
| **Deep reinforcement learning** (học tăng cường sâu) | Tác tử dùng mạng sâu, học qua tương tác với môi trường | AlphaGo |
| **Few-shot learning** (học từ ít mẫu) | Giải bài toán mới chỉ với ít dữ liệu | Nhận ra lớp mới sau vài ví dụ |

> [!NOTE] Ghi chú thuật ngữ
> Ở nhiều tài liệu khác, "mislabeled" cũng được dùng cho nhãn bị gán sai trong dữ liệu. Khi đọc, hãy xem người viết đang nói lỗi của nhãn hay lỗi của mô hình.

## 6. Ví dụ minh họa

### Làm mẫu 1: nhãn sai có đáng sửa không (Câu 4)

1. Ghi lại dữ kiện: mô hình A có lỗi dev 2,1%, mô hình B là 1,9%, nhãn sai gây khoảng 0,6% lỗi.
2. Chênh lệch giữa hai mô hình là $2{,}1 - 1{,}9 = 0{,}2$ điểm phần trăm.
3. Nhiễu do nhãn (0,6) lớn hơn chênh lệch (0,2), nên thứ hạng hiện tại chưa đáng tin. Cần sửa nhãn.
4. Loại phương án "chọn ngay B" vì nó tin vào con số bị nhiễu. Loại "sửa tập huấn luyện trước" vì vấn đề nằm ở phép đo. Loại "chỉ sửa dev" vì dev và test sẽ không còn nhất quán.

### Làm mẫu 2: đọc chuỗi lỗi (Câu 7)

Tính lần lượt từng khoảng chênh, theo đúng thứ tự:

| Khoảng chênh | Phép tính | Ý nghĩa |
|---|---|---|
| Huấn luyện và con người | $2 - 1 = 1$ | Bias tránh được |
| Training-dev và huấn luyện | $3 - 2 = 1$ | Variance |
| Dev và training-dev | $11 - 3 = 8$ | Data mismatch |
| Test và dev | $11{,}5 - 11 = 0{,}5$ | Quá khớp tập dev |

Khoảng lớn nhất là 8 điểm, nên data mismatch là ưu tiên. Nếu chỉ so lỗi huấn luyện (2%) với lỗi dev (11%), bạn dễ kết luận nhầm là variance.

### Làm mẫu 3: mất mát khi thiếu nhãn (Câu 12)

Với mỗi nhãn đã biết, mất mát logistic là $-y\log\hat{y} - (1-y)\log(1-\hat{y})$. Nhãn thiếu không được đưa vào tổng. Tính tay với logarit tự nhiên:

$$-\ln 0{,}8 - \ln(1-0{,}1) - \ln(1-0{,}5) \approx 0{,}223 + 0{,}105 + 0{,}693 = 1{,}021$$

Nếu coi nhãn thiếu là 0, bạn cộng thêm một số hạng và vô tình dạy mạng rằng vật thể đó không có trong ảnh.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Variance và data mismatch | Variance: lỗi tăng từ huấn luyện sang training-dev. Mismatch: lỗi tăng từ training-dev sang dev |
| Training-dev và dev | Training-dev theo phân phối huấn luyện; dev theo phân phối bạn muốn làm tốt |
| Nhãn sai và mô hình đoán sai | Một bên là lỗi của dữ liệu, một bên là lỗi của mô hình |
| Tỷ lệ trong số lỗi và tỷ lệ trên toàn tập | 30% số lỗi khi lỗi dev là 2% chỉ bằng 0,6% toàn tập |
| Học chuyển giao và học đa tác vụ | Chuyển giao học tuần tự A rồi B; đa tác vụ học cùng lúc |
| Đa tác vụ và softmax | Đa tác vụ cho nhiều nhãn cùng đúng; softmax chọn đúng một lớp |
| End-to-end và hệ thống nhiều bước | End-to-end cần nhiều cặp (đầu vào, đầu ra cuối); nhiều bước tận dụng dữ liệu riêng cho từng phần |

> [!WARNING] Cảnh báo
> Phân tích lỗi thủ công thực hiện trên tập dev. Đừng xem từng mẫu của tập test, vì khi đó test không còn là phép đánh giá khách quan.

## 8. Câu hỏi ôn tập

### Câu 1

Mục đích chính của phân tích lỗi thủ công là gì?

A. Tự động tìm siêu tham số tốt nhất cho mạng  
B. Biết loại lỗi nào đáng đầu tư công sức nhất  
C. Chứng minh mô hình đã tổng quát hóa tốt trên tập test  
D. Thay thế việc chọn chỉ số đánh giá cho dự án  

**Đáp án:** B. **Giải thích:** Đếm lỗi theo loại cho biết trần cải thiện của mỗi hướng, từ đó chọn ưu tiên. A là việc dò siêu tham số. C sai vì phân tích lỗi không chứng minh chất lượng trên test. D sai vì chỉ số phải có trước để biết mẫu nào là lỗi và mục tiêu là gì.

### Câu 2

Một bộ phân loại có lỗi dev 8%. Trong 100 mẫu lỗi được xem, 25 mẫu là ảnh mờ. Nếu xử lý được toàn bộ lỗi do ảnh mờ và các lỗi khác giữ nguyên, lỗi dev ước tính còn bao nhiêu?

A. 7,75%  
B. 5,5%  
C. 6%  
D. 2%  

**Đáp án:** C. **Giải thích:** Ảnh mờ chiếm 25% số lỗi, tức $0{,}25 \times 8 = 2$ điểm phần trăm, nên còn $8 - 2 = 6\%$. A, B lấy sai phần được giảm. D là phần giảm được, không phải lỗi còn lại.

### Câu 3

Những nhận định nào đúng về nhãn sai trong tập huấn luyện của mạng sâu? (chọn nhiều)

A. Một ít lỗi ngẫu nhiên thường không gây hại nhiều  
B. Mọi nhãn sai đều phải được sửa trước khi huấn luyện lần đầu  
C. Lỗi có quy luật tự triệt tiêu khi tập dữ liệu đủ lớn  
D. Lỗi hệ thống có thể khiến mô hình học sai quy luật  

**Đáp án:** A, D. **Giải thích:** Học sâu chịu được lỗi ngẫu nhiên khá tốt, nhưng lỗi có hệ thống sẽ được mô hình học theo. B sai vì không nhất thiết sửa hết tập huấn luyện. C sai vì thêm dữ liệu mang cùng quy luật sai không làm quy luật đó mất đi.

### Câu 4

Giả sử một nhóm so sánh hai mô hình: mô hình A có lỗi dev 2,1%, mô hình B có lỗi dev 1,9%. Kiểm tra cho thấy nhãn sai gây ra khoảng 0,6% lỗi trên tập dev. Nhóm nên làm gì?

A. Sửa nhãn ở cả dev và test rồi đánh giá lại  
B. Chọn ngay mô hình B vì lỗi đo được trên dev thấp hơn mô hình A  
C. Chỉ sửa nhãn trong tập huấn luyện, giữ nguyên dev và test  
D. Sửa nhãn của tập dev, còn tập test giữ nguyên để làm đối chứng  

**Đáp án:** A. **Giải thích:** Nhiễu do nhãn (0,6 điểm) lớn hơn chênh lệch giữa hai mô hình (0,2 điểm), nên phép so sánh chưa tin được. B dựa trên số đo nhiễu. C không sửa được phép đo. D làm dev và test không còn cùng phân phối.

### Câu 5

Đúng hay sai: Khi sửa nhãn của tập dev, chỉ cần xem lại các mẫu mô hình đoán sai là đủ để có đánh giá không thiên lệch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có những mẫu được tính là "đúng" chỉ vì mô hình đoán trùng với nhãn sai. Nếu chỉ sửa các mẫu đoán sai, lỗi đo được dễ bị lạc quan hơn thực tế.

### Câu 6

Giả sử một ứng dụng nhận diện mèo có 200.000 ảnh từ web và 10.000 ảnh do người dùng điện thoại tải lên. Mục tiêu là làm tốt trên ảnh người dùng. Cách chia nào hợp lý nhất?

A. Trộn cả 210.000 ảnh, xáo ngẫu nhiên rồi chia train, dev, test  
B. Huấn luyện bằng ảnh người dùng, còn dev và test lấy từ ảnh web  
C. Bỏ ảnh web, chia 10.000 ảnh người dùng thành train, dev, test  
D. Train gồm ảnh web và 5.000 ảnh người dùng; dev, test mỗi tập 2.500 ảnh người dùng  

**Đáp án:** D. **Giải thích:** Dev và test phản ánh đúng mục tiêu, train vẫn lớn. A khiến tập dev 2.500 ảnh chỉ có khoảng 119 ảnh người dùng (tính tay). B nhắm sai đích. C làm tập huấn luyện quá nhỏ.

### Câu 7

Một mô hình có các mức lỗi: con người 1%, huấn luyện 2%, training-dev 3%, dev 11%, test 11,5%. Vấn đề lớn nhất là gì?

A. Variance cao  
B. Data mismatch  
C. Bias tránh được cao  
D. Quá khớp tập dev  

**Đáp án:** B. **Giải thích:** Từ training-dev sang dev, lỗi tăng 8 điểm. Variance chỉ 1 điểm (2% lên 3%), bias tránh được 1 điểm (1% lên 2%), chênh giữa test và dev 0,5 điểm.

### Câu 8

Đúng hay sai: Tập training-dev có cùng phân phối với tập dev, nhưng không được dùng để huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Training-dev có cùng phân phối với tập huấn luyện. Nhờ vậy, chênh lệch giữa lỗi huấn luyện và lỗi training-dev chỉ phản ánh việc mô hình chưa thấy dữ liệu, tức variance.

### Câu 9

Giả sử bạn có 10.000 giờ giọng nói sạch và 1 giờ tiếng ồn trong xe, dùng để tổng hợp dữ liệu huấn luyện. Nhận định nào đúng? (chọn nhiều)

A. Lặp 1 giờ tiếng ồn cho đủ 10.000 giờ cho độ đa dạng tương đương 10.000 giờ ồn thật  
B. Mô hình có thể quá khớp vào đúng đoạn tiếng ồn 1 giờ đó  
C. Nên thu thêm nhiều loại tiếng ồn khác nhau trong xe  
D. Tai người nghe thấy tự nhiên là đủ bảo đảm dữ liệu không gây quá khớp  

**Đáp án:** B, C. **Giải thích:** Một giờ tiếng ồn chỉ phủ một phần rất hẹp của thực tế, nên cần nguồn đa dạng hơn. A sai vì lặp lại không tạo thông tin mới. D sai vì tai người khó nhận ra dữ liệu chỉ nằm trong một tập con nhỏ.

### Câu 10

Giả sử bạn có mạng đã huấn luyện trên lượng ảnh tự nhiên rất lớn và chỉ có một tập nhỏ ảnh X-quang đã gán nhãn. Bước đầu hợp lý là gì?

A. Khởi tạo lại toàn bộ trọng số rồi huấn luyện chỉ trên ảnh X-quang  
B. Giữ nguyên cả lớp đầu ra cũ và dùng ngay để chẩn đoán  
C. Thay lớp đầu ra và chủ yếu huấn luyện lớp mới này  
D. Trộn ảnh X-quang vào ảnh tự nhiên và giữ nguyên danh sách lớp cũ  

**Đáp án:** C. **Giải thích:** Đặc trưng thị giác cơ bản có thể dùng lại, còn ít dữ liệu thì nên huấn luyện ít tham số. A bỏ mất kiến thức đã học. B và D giữ đầu ra không phù hợp với tác vụ chẩn đoán.

### Câu 11

Trường hợp nào học chuyển giao từ tác vụ A sang tác vụ B ít có lợi nhất?

A. A và B cùng dùng ảnh, A có nhiều dữ liệu hơn hẳn  
B. A nhận diện giọng nói, B nhận diện từ khóa đánh thức  
C. A và B chia sẻ đặc trưng cấp thấp, B rất ít dữ liệu  
D. A có ít dữ liệu hơn B rất nhiều dù cùng loại đầu vào  

**Đáp án:** D. **Giải thích:** Khi B đã nhiều dữ liệu hơn A, học thẳng trên B thường đáng giá hơn phần kiến thức ít ỏi từ A. A, B, C đều thỏa các điều kiện thuận lợi: cùng loại đầu vào, đặc trưng có ích, A giàu dữ liệu hơn.

### Câu 12

Một mạng đa tác vụ dự đoán 4 nhãn. Với một ảnh, nhãn thật là $[1, 0, ?, 0]$, trong đó dấu hỏi là nhãn thiếu. Xác suất dự đoán là $[0{,}8;\ 0{,}1;\ 0{,}7;\ 0{,}5]$. Tổng mất mát logistic (logarit tự nhiên) trên các nhãn đã biết xấp xỉ bao nhiêu?

A. 1,02  
B. 2,23  
C. 0,33  
D. 1,38  

**Đáp án:** A. **Giải thích:** Chỉ cộng ba nhãn đã biết: $0{,}223 + 0{,}105 + 0{,}693 \approx 1{,}02$. B là kết quả khi coi nhãn thiếu bằng 0. C bỏ sót thêm nhãn thứ tư. D là kết quả khi coi nhãn thiếu bằng 1.

### Câu 13

Một ảnh đường phố có thể vừa có người đi bộ, vừa có xe, vừa có biển dừng. Thiết kế đầu ra nào phù hợp?

A. Một softmax trên bốn lớp, chọn lớp có xác suất lớn nhất  
B. Bốn đầu ra sigmoid, mỗi đầu ra có mất mát logistic riêng  
C. Một đầu ra sigmoid duy nhất cho câu hỏi ảnh có vật thể nào không  
D. Một đầu ra tuyến tính dự đoán số thứ tự của vật thể chính  

**Đáp án:** B. **Giải thích:** Mỗi nhãn là một câu hỏi có hoặc không, nhiều nhãn có thể cùng đúng. A buộc chọn một lớp. C không cho biết vật thể nào. D biến nhãn phân loại thành số có thứ tự vô nghĩa.

### Câu 14

Giả sử bạn làm cửa quay mở bằng khuôn mặt, có nhiều dữ liệu để phát hiện mặt và để so khớp danh tính, nhưng rất ít cặp ảnh camera toàn cảnh kèm danh tính. Nên chọn cách nào?

A. Một mạng end-to-end đi thẳng từ ảnh camera đến danh tính  
B. Một mạng học đa tác vụ chỉ dự đoán vị trí khuôn mặt  
C. Phát hiện và cắt khuôn mặt trước, rồi nhận diện danh tính  
D. Chờ gom đủ dữ liệu toàn cảnh rồi mới bắt đầu làm hệ thống  

**Đáp án:** C. **Giải thích:** Mỗi bước đơn giản hơn và có dữ liệu dồi dào. A thiếu dữ liệu cho ánh xạ trực tiếp. B không trả lời được người đó là ai. D trì hoãn trong khi đã đủ dữ liệu cho phương án hai bước.

### Câu 15

Đúng hay sai: Khi dữ liệu còn ít, các thành phần được thiết kế bằng tri thức con người có thể giúp hệ thống đạt hiệu suất tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tri thức của hệ thống đến từ dữ liệu và từ thiết kế tay. Ít dữ liệu thì thiết kế tốt bù được phần thiếu. Tuy vậy, quy tắc áp đặt kém phù hợp vẫn có thể cản mô hình.

### Câu 16

Giả sử một nhóm bắt đầu bài toán mới, ít kinh nghiệm và ít tài liệu tham khảo, mục tiêu là sản phẩm chạy tốt. Họ nên làm gì đầu tiên?

A. Thiết kế kiến trúc phức tạp nhất có thể để khỏi phải sửa về sau  
B. Dành vài tháng thu thập dữ liệu cho mọi loại lỗi có thể nghĩ ra  
C. Phát minh thuật toán mới trước khi chọn chỉ số đánh giá  
D. Đặt dev/test và chỉ số, rồi dựng nhanh một bản đơn giản  

**Đáp án:** D. **Giải thích:** Bản đầu tiên cho phép phân tích bias, variance và lỗi để ưu tiên đúng. A dễ phức tạp hóa sớm. B đầu tư khi chưa biết lỗi nào quan trọng. C không phục vụ mục tiêu làm sản phẩm và còn thiếu đích đo.

### Câu 17

Tự luận ngắn: Khi tập huấn luyện và tập dev khác phân phối, vì sao không thể kết luận variance cao chỉ từ việc lỗi dev lớn hơn lỗi huấn luyện nhiều?

**Đáp án:** Có hai yếu tố thay đổi cùng lúc: dữ liệu dev là dữ liệu mô hình chưa thấy, và nó thuộc phân phối khác, có thể khó hơn. Cần thêm tập training-dev để tách phần do variance khỏi phần do data mismatch.

### Câu 18

Tự luận ngắn: Nêu hai lời khuyên của Ruslan Salakhutdinov cho người muốn theo đuổi học sâu.

**Đáp án:** Dám thử ý tưởng mới và không ngại bài toán khó. Hiểu bản chất thuật toán thay vì chỉ gọi thư viện, chẳng hạn tự cài đặt lan truyền ngược (backpropagation) từ đầu.

## 9. Tóm tắt kiến thức

- Đếm lỗi theo loại để biết trần cải thiện trước khi đầu tư.
- Nhãn sai ngẫu nhiên ở tập huấn luyện ít đáng lo hơn lỗi hệ thống. Khi sửa dev thì sửa cả test và xem cả mẫu đoán đúng.
- Dev/test phải đại diện cho dữ liệu thực tế. Tập huấn luyện được phép khác phân phối nếu nhờ đó có thêm dữ liệu hữu ích.
- Training-dev giúp tách variance khỏi data mismatch. Mismatch được giảm bằng cách thu thập hoặc tổng hợp dữ liệu, chú ý tránh quá khớp vào tập mô phỏng hẹp.
- Học chuyển giao hợp khi tác vụ đích ít dữ liệu. Học đa tác vụ hợp khi các tác vụ chia sẻ đặc trưng và mạng đủ lớn.
- End-to-end cần rất nhiều cặp đầu vào và đầu ra; thiếu thì chia thành nhiều bước.
- Theo Ruslan Salakhutdinov, các hướng đáng chú ý gồm học không giám sát, học tăng cường sâu, xử lý ngôn ngữ và lập luận, học từ ít dữ liệu. Môi trường học thuật tự do hơn, công ty nhiều tài nguyên hơn.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo được gợi ý là Deep Learning 4: mạng tích chập, nơi bạn làm việc sâu hơn với dữ liệu ảnh. Trước đó, hãy thử lập một bảng phân tích lỗi cho một mô hình bạn đang có.
