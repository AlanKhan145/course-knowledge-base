---
id: "nmkhdl--15"
title: "EDA và các số đo thống kê mô tả"
description: "Giải thích quy trình EDA và vận dụng các số đo vị trí, độ phân tán để mô tả dữ liệu có căn cứ."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "eda", "thong-ke-mo-ta", "phan-tich-du-lieu"]
objectives:
  - "Giải thích vai trò và vòng lặp đặt câu hỏi của EDA."
  - "Phân biệt dữ liệu đơn biến, hai biến, đa biến và kiểu số, kiểu phân loại."
  - "Tính và so sánh mean, median, mode, variance và standard deviation."
  - "Chọn số đo mô tả phù hợp với phân bố và ngoại lệ, đồng thời nêu giới hạn của chúng."
prerequisites:
  - "Ôn tập: Tích hợp và làm sạch dữ liệu"
assessment: true
---

# EDA và các số đo thống kê mô tả
> [!SUMMARY] Tóm tắt nhanh
> EDA giúp ta hiểu dữ liệu trước khi chọn cách xử lý hoặc xây dựng mô hình. Bài này giới thiệu vòng lặp khám phá và các số đo mô tả cơ bản để nhận ra trung tâm, độ phân tán và giới hạn của dữ liệu.

## 1. Tổng quan
Sau khi tích hợp và làm sạch dữ liệu, ta cần biết tập dữ liệu thực sự đang kể điều gì. Phân tích khám phá dữ liệu, thường gọi là **Exploratory Data Analysis** (EDA, phân tích khám phá dữ liệu), giúp nhận ra lỗi, xu hướng, mối liên hệ và điểm bất thường trước khi đưa ra kết luận. EDA kết hợp câu hỏi, quan sát bằng đồ thị và thống kê; đây là một cách tư duy lặp lại chứ không phải một công thức làm một lần. Bài này đặt nền móng cho việc mô tả dữ liệu; bài tiếp theo sẽ đi sâu vào các biểu đồ khám phá như histogram, box plot và scatter plot.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò và vòng lặp đặt câu hỏi của EDA.
- [ ] Phân biệt dữ liệu đơn biến, hai biến, đa biến và kiểu số, kiểu phân loại.
- [ ] Tính và so sánh mean, median, mode, variance và standard deviation.
- [ ] Chọn số đo mô tả phù hợp với phân bố và ngoại lệ, đồng thời nêu giới hạn của chúng.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: Tích hợp và làm sạch dữ liệu](../03-tich-hop-va-lam-sach/05-on-tap-tich-hop-va-lam-sach-du-lieu.md). Hãy nhớ rằng một hàng thường biểu diễn một quan sát, còn một cột biểu diễn một biến; kiểu dữ liệu của cột quyết định phép tính nào có ý nghĩa. Thống kê mô tả tóm lược dữ liệu đang có, nhưng tự nó không chứng minh nguyên nhân hay dự đoán tương lai.

## 4. Thử đoán trước
1. Nếu một mức thu nhập rất lớn xuất hiện trong một nhóm, mean hay median thường bị kéo mạnh hơn?
2. Hai nhóm có cùng mean thì chắc chắn phân bố của chúng giống nhau không?
3. Có thể tính mean có ý nghĩa cho một cột ghi tên tỉnh không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần khám phá dữ liệu
Trước khi khai thác dữ liệu, cần hiểu dữ liệu đang có. Ta kiểm tra giá trị thiếu, sai định dạng, giá trị không hợp lệ và những điểm bất thường. Ta cũng tìm pattern (đặc trưng lặp lại, xu hướng hoặc mối liên hệ) để hình thành giả thuyết có căn cứ. Nếu giả định thống kê không hợp với dữ liệu, chẳng hạn phân bố rất lệch nhưng ta chỉ nhìn mean, cần điều chỉnh cách mô tả hoặc phân tích. Không hiểu dữ liệu khiến việc rút ra giá trị từ nó dễ sai.

Ví dụ trong sức khỏe là xem hồ sơ bệnh án để tìm yếu tố nguy cơ; trong tài chính là phân tích dòng tiền và giao dịch để nhận diện, dự đoán rủi ro. Trong quản lý rủi ro, EDA có thể giúp phát hiện yếu tố đáng chú ý để đề xuất biện pháp giảm thiểu. Đây là hỗ trợ ra quyết định, không phải bằng chứng rằng một yếu tố gây ra rủi ro.

### 5.2. EDA là cách làm việc có vòng lặp
EDA quan tâm đến cấu trúc, ngoại lệ và pattern; xem xét các điểm dữ liệu, thống kê, trực quan hóa, phân cụm, phát hiện bất thường và giảm chiều. Các kỹ thuật ấy có thể phục vụ EDA, nhưng EDA không đồng nghĩa với một danh sách kỹ thuật. Cốt lõi là triết lý chủ động đặt câu hỏi, quan sát dữ liệu và sửa cách hiểu khi có bằng chứng mới. Kinh nghiệm con người hữu ích để nhận ra mẫu hình, đồng thời cần kiểm tra mẫu hình thay vì tin ngay vào trực giác.

```mermaid
flowchart LR
A["Ưu tiên câu hỏi"] --> B["Đặt câu hỏi cụ thể"]
B --> C["Tạo đồ thị hoặc tính thống kê"]
C --> D["Xem xét kết quả"]
D --> E["Đặt câu hỏi mới"]
E --> A
```

Ta thường ưu tiên câu hỏi quan trọng trước, chọn phép xem xét phù hợp, rồi lặp lại. Ví dụ: “Giá trị điển hình là bao nhiêu?” có thể dẫn tới mean và median; “Có ngoại lệ không?” gợi ý xem dữ liệu và biểu đồ phù hợp. Các câu hỏi khác gồm: dữ liệu nhiễu đến đâu, có gần phân bố nào không, đặc trưng nào quan trọng với bài toán, đặc trưng đó liên hệ ra sao với mục tiêu, có tách được tín hiệu khỏi nhiễu không, có trích xuất được cấu trúc không?

### 5.3. Quan sát, biến và số chiều
**Data** (dữ liệu) có thể xem là tập hợp các **observation** (quan sát). Một **variable** (biến) là tập giá trị mô tả một khía cạnh qua các quan sát, chẳng hạn tuổi hoặc loại sản phẩm. Đoạn ghi chép về biến không đưa ra định nghĩa riêng, vì vậy ở đây dùng cách hiểu thống kê phổ biến vừa nêu.

Phân biệt kiểu **numerical** (số) với **categorical** (phân loại). Tuổi và số lần mua thường là số; nhóm sản phẩm là phân loại. Mã bưu chính dù gồm chữ số có thể là nhãn phân loại, không phải đại lượng để lấy trung bình. Xét số biến, dữ liệu **univariate** (đơn biến) có một biến, **bivariate** (hai biến) xem hai biến cùng nhau, còn **multivariate** (đa biến) xem nhiều biến trong mỗi quan sát.

### 5.4. Số đo vị trí: mean, median, mode
**Central tendency** (xu hướng trung tâm) là cách mô tả một giá trị đại diện ở vùng trung tâm của dữ liệu. **Mean** (số bình quân, trung bình cộng) bằng tổng các giá trị chia số quan sát: $\bar{x}=\frac{1}{n}\sum_{i=1}^{n}x_i$. **Median** (trung vị) là giá trị giữa sau khi sắp xếp; một nửa số quan sát nằm ở mỗi phía, có thể có giá trị bằng trung vị. Với số lượng lẻ, lấy giá trị giữa; với số lượng chẵn, lấy trung bình hai giá trị giữa. **Mode** (yếu vị) là giá trị xuất hiện thường xuyên nhất; dữ liệu có thể có nhiều mode hoặc không có mode nổi bật.

| Số đo | Ý nghĩa | Thường hữu ích khi | Giới hạn |
|---|---|---|---|
| Mean | Tổng chia số quan sát | Phân bố tương đối đối xứng, ít ngoại lệ | Bị kéo bởi giá trị cực lớn hoặc cực nhỏ |
| Median | Giá trị giữa sau sắp xếp | Phân bố lệch hoặc có ngoại lệ | Không phản ánh mức độ xa gần của mọi điểm |
| Mode | Giá trị xuất hiện nhiều nhất | Tìm mức phổ biến, kể cả dữ liệu phân loại | Có thể có nhiều mode hoặc không rõ mode |

### 5.5. Số đo quy mô và hình dạng
**Variance** (phương sai) đo độ phân tán bằng bình phương độ lệch quanh mean. Với toàn bộ tổng thể, $\sigma^2=\frac{1}{N}\sum_{i=1}^{N}(x_i-\mu)^2$; với mẫu dùng để ước lượng phương sai tổng thể, thường dùng mẫu số $n-1$. Vì vậy cần nói rõ đang tính loại nào. **Standard deviation** (độ lệch chuẩn) là căn bậc hai phương sai, nên có cùng đơn vị với dữ liệu gốc; phương sai có đơn vị bình phương.

**Skewness** (độ lệch) mô tả mức bất đối xứng của phân bố; **kurtosis** (độ nhọn) mô tả đặc điểm độ nhọn và đuôi phân bố theo một định nghĩa thống kê cụ thể. Hai số đo này không thuộc nhóm đo vị trí hay đo quy mô. Việc mô tả hình dạng cần kết hợp biểu đồ và ngữ cảnh, không nên diễn giải một chỉ số đơn độc.

## 6. Giải thích chi tiết
Giá trị trung tâm và độ phân tán trả lời hai câu hỏi khác nhau: “điển hình ở đâu?” và “các quan sát cách nhau thế nào?”. Chỉ biết mean không cho biết điểm dữ liệu tập trung sít hay trải rộng. Mean và độ lệch chuẩn thường dễ diễn giải khi phân bố tương đối cân đối, nhưng ngoại lệ có thể ảnh hưởng mạnh. Median bền vững hơn trước một vài giá trị cực đoan, song không thay thế việc tìm hiểu vì sao chúng xuất hiện.

> [!TIP] Chọn số đo
> Khi phân bố có vẻ cân đối và không có ngoại lệ đáng kể, xem mean cùng độ lệch chuẩn. Khi lệch hoặc có ngoại lệ, xem median và kiểm tra các điểm xa; đừng xóa chúng chỉ vì chúng làm số đo thay đổi.

Đồ thị và thống kê bổ trợ nhau. Một thống kê nén nhiều quan sát thành một con số; biểu đồ có thể để lộ nhiều cụm, khoảng trống hoặc đuôi dài mà con số đó che khuất. Chiến lược hữu ích là xem từng biến trước, rồi xem quan hệ giữa các biến. Bắt đầu bằng đồ thị để định hướng, sau đó tính thống kê cho khía cạnh cụ thể. Với biến phân loại, đếm tần suất thường hợp lý hơn tính mean; với biến số, có thể xem phân bố và độ phân tán.

> [!WARNING] Tương quan và nguyên nhân
> Một mối liên hệ quan sát được không chứng minh biến này gây ra biến kia. Có thể còn yếu tố khác, sai lệch thu thập hoặc dữ liệu thiếu. EDA gợi ý câu hỏi và giả thuyết để kiểm tra tiếp.

> [!NOTE] Đọc số đo có điều kiện
> Kết quả phụ thuộc vào dữ liệu, cách xử lý thiếu và lựa chọn công thức. Với variance của mẫu, mẫu số thường là $n-1$; variance tổng thể dùng $N$. Luôn ghi rõ định nghĩa khi so sánh kết quả giữa công cụ.

## 7. Ví dụ minh họa
Giả sử một cửa hàng ghi số mặt hàng trong mỗi giỏ của năm khách: 1, 2, 2, 3, 12. Đây là dữ liệu số đơn biến.

1. Sắp xếp dữ liệu; dãy đã ở thứ tự tăng. Có năm quan sát nên median là giá trị thứ ba, bằng 2. Lý do: hai giá trị đứng trước và hai giá trị đứng sau.
2. Tính mean: tổng tính tay là 20, chia 5 được 4. Mode là 2 vì xuất hiện nhiều nhất.
3. So sánh mean 4 và median 2. Giá trị 12 kéo mean lên; median vẫn đại diện cho vị trí giữa. Vì thế nếu câu hỏi là quy mô giỏ điển hình, median có thể hữu ích hơn, nhưng 12 vẫn cần được kiểm tra: đó có thể là giỏ mua lớn hợp lệ hoặc lỗi nhập.
4. Tính tay phương sai tổng thể để minh họa: mean là 4, bình phương độ lệch lần lượt là 9, 4, 4, 1, 64; tổng 82, chia 5 được 16,4. Độ lệch chuẩn là căn bậc hai của 16,4, xấp xỉ 4,05 theo phép tính tay. Độ lệch chuẩn lớn so với median cho thấy các giá trị không tụ sát quanh mean; cần xem phân bố và ngữ cảnh trước khi diễn giải.

Trong công việc, có thể dùng thư viện để tính, nhưng cần biết hàm mặc định đang trả phương sai mẫu hay tổng thể. Đoạn mã sau minh họa thống kê mẫu và tổng thể tách biệt:

```python
import statistics

so_gio = [1, 2, 2, 3, 12]
mean = statistics.mean(so_gio)
median = statistics.median(so_gio)
mode = statistics.mode(so_gio)
variance_population = statistics.pvariance(so_gio)
std_population = statistics.pstdev(so_gio)

print(mean, median, mode)
print(variance_population, std_population)
```

## 8. Thực hành
Một nhóm ghi thời gian chờ theo phút: 4, 5, 5, 6, 20. Tự làm trước khi mở lời giải.

- [ ] Sắp xếp dữ liệu và tìm median.
- [ ] Tính mean và mode.
- [ ] Nêu số đo trung tâm nào ít bị giá trị 20 kéo hơn và giải thích.
- [ ] Nêu một câu hỏi cần kiểm tra trước khi xem 20 là lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Dãy đã sắp xếp. Median là 5; mean là (4 + 5 + 5 + 6 + 20) / 5 = 8; mode là 5. Median ít bị giá trị 20 kéo hơn vì vị trí giữa không phụ thuộc độ lớn của điểm xa. Cần kiểm tra 20 là thời gian chờ hợp lệ, lỗi nhập hay trường hợp vận hành đặc biệt; không nên tự động loại bỏ.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm mean với median** — mean dùng tổng chia số điểm, median là điểm giữa sau khi sắp xếp; ngoại lệ thường kéo mean mạnh hơn.
- **Nhầm mode với mean** — mode là giá trị phổ biến nhất, không phải trung bình; mode dùng được cả với nhãn phân loại.
- **Nhầm phương sai với độ lệch chuẩn** — phương sai bình phương đơn vị, độ lệch chuẩn lấy căn nên trở về đơn vị dữ liệu.
- **Nhầm ngoại lệ với lỗi** — ngoại lệ là điểm khác biệt cần điều tra; chỉ xác nhận lỗi sau khi kiểm tra quy trình và ngữ cảnh.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân, mỗi ý bằng lời của mình:
1. EDA giúp quyết định điều gì trước khi mô hình hóa?
2. Vì sao nên đặt câu hỏi rồi mới chọn phép tính hoặc đồ thị?
3. Khi nào median phù hợp hơn mean, và tại sao?
4. Độ lệch chuẩn cho biết điều gì mà mean không cho biết?

## 11. Câu hỏi ôn tập

### Câu 1
EDA chủ yếu được hiểu như thế nào?

A. Một triết lý đặt câu hỏi và tìm hiểu dữ liệu có hệ thống  
B. Một thuật toán luôn tự động làm sạch mọi cột  
C. Một mô hình dự đoán nhãn cho quan sát mới  
D. Một phép biến đổi bắt buộc trước mọi phép tính  

**Đáp án:** A. **Giải thích:** EDA là cách tiếp cận lặp để hiểu dữ liệu; đồ thị và thống kê là công cụ phục vụ cách tiếp cận đó.

### Câu 2
Với dữ liệu số có phân bố lệch và một giá trị cực lớn, số đo vị trí nào thường ít bị giá trị đó kéo hơn?

A. Mean, vì nó chia tổng cho số điểm  
B. Median, vì nó phụ thuộc thứ tự và vị trí giữa  
C. Variance, vì nó là số đo vị trí  
D. Standard deviation, vì nó bằng giá trị phổ biến nhất  

**Đáp án:** B. **Giải thích:** Median dựa trên vị trí sau khi sắp xếp; mean chịu ảnh hưởng trực tiếp từ độ lớn của mọi giá trị.

### Câu 3
Một tập dữ liệu có hai biến được quan sát đồng thời thuộc loại nào?

A. Đơn biến  
B. Đa biến theo nghĩa chỉ có một biến  
C. Hai biến  
D. Phân loại  

**Đáp án:** C. **Giải thích:** Bivariate nghĩa là xem hai biến trong mỗi quan sát.

### Câu 4
Những phát biểu nào đúng về các số đo mô tả? (chọn nhiều)

A. Độ lệch chuẩn là căn bậc hai của phương sai.  
B. Mean luôn không bị ảnh hưởng bởi ngoại lệ.  
C. Mode là giá trị xuất hiện thường xuyên nhất.  
D. Median với số điểm chẵn là trung bình của hai giá trị giữa.  

**Đáp án:** A, C, D. **Giải thích:** A, C và D mô tả đúng định nghĩa; mean có thể bị ngoại lệ kéo nên B sai.

### Câu 5
Đúng hay sai: Một mối liên hệ phát hiện được trong EDA đủ để chứng minh một biến gây ra biến kia. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mối liên hệ quan sát được không tự chứng minh quan hệ nhân quả; cần thiết kế phân tích và kiểm tra thêm.

### Câu 6
Với dữ liệu 2, 4, 4, 6, 9, mode là giá trị nào?

A. 5  
B. 6  
C. 9  
D. 4  

**Đáp án:** D. **Giải thích:** Giá trị 4 xuất hiện hai lần, nhiều hơn các giá trị còn lại.

### Câu 7
Vì sao EDA thường xem từng biến trước rồi mới khảo sát mối liên hệ giữa các biến? Nêu một ví dụ về câu hỏi có thể đặt ra.

**Đáp án:** Xem từng biến giúp phát hiện kiểu dữ liệu, giá trị thiếu, phân bố và ngoại lệ trước khi diễn giải quan hệ. Chẳng hạn, sau khi xem phân bố thời gian giao hàng, ta có thể hỏi thời gian giao hàng có liên hệ với khu vực phục vụ hay không.

## 12. Tóm tắt kiến thức
- EDA là quá trình lặp gồm ưu tiên câu hỏi, xem dữ liệu, đánh giá kết quả và đặt câu hỏi tiếp.
- EDA giúp nhận ra lỗi, pattern, ngoại lệ và giả định không phù hợp để lựa chọn cách xử lý có căn cứ.
- Mean, median và mode mô tả các khía cạnh khác nhau của trung tâm; lựa chọn phụ thuộc phân bố và loại biến.
- Variance và standard deviation đo độ phân tán; cần phân biệt công thức mẫu với tổng thể.
- Đồ thị, thống kê và ngữ cảnh phải được đọc cùng nhau; mối liên hệ không tự chứng minh nguyên nhân.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Exploratory Data Analysis.
- Thống kê mô tả.

## 14. Bài học tiếp theo
Tiếp tục với [Biểu đồ khám phá: histogram, box, độ lệch, scatter](./02-bieu-do-kham-pha-histogram-box-do-lech-scatter.md) để nhận diện hình dạng phân bố, ngoại lệ và mối liên hệ bằng hình ảnh.
