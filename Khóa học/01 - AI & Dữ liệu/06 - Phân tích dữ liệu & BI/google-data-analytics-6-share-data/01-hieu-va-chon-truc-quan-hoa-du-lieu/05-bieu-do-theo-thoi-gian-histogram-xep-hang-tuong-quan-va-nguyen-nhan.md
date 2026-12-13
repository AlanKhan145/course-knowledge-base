---
id: "gda-share--05"
title: "Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân"
description: "Chọn biểu đồ phù hợp để đọc xu hướng, phân phối và thứ hạng, đồng thời diễn giải thận trọng mối liên hệ giữa các biến."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bieu-do", "tuong-quan"]
objectives:
  - "Giải thích khi nào dùng biểu đồ theo thời gian, histogram và biểu đồ thanh xếp hạng."
  - "So sánh cách nhóm thời gian và khoảng giá trị để nhận ra xu hướng hoặc phân phối."
  - "Phân biệt tương quan dương, tương quan âm, không tương quan và quan hệ nhân quả."
  - "Vận dụng ngữ cảnh và giới hạn công cụ trước khi kết luận về mối quan hệ dữ liệu."
prerequisites:
  - "Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm"
assessment: true
---

# Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn cách biểu diễn phù hợp khi muốn theo dõi thay đổi theo thời gian, hiểu phân phối của một biến hoặc so sánh thứ hạng. Bạn cũng sẽ học cách đọc tương quan mà không vội kết luận rằng một biến đã gây ra biến còn lại.

## 1. Tổng quan

Một biểu đồ tốt bắt đầu từ câu hỏi: ta cần thấy sự thay đổi, hình dạng phân phối, thứ hạng hay mối liên hệ? Dữ liệu tin tức theo ngày sẽ cần cách nhìn khác với danh sách nhóm được xếp từ cao xuống thấp. Histogram lại trả lời câu hỏi những giá trị thường tập trung ở đâu. Cuối cùng, ngay cả khi hai biến cùng thay đổi, biểu đồ cũng không tự chứng minh biến này gây ra biến kia. Bài này tiếp nối phần [Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm](./04-bon-dang-bieu-do-nen-tang-va-hinh-anh-gay-hieu-nham.md), tập trung vào các tình huống chọn biểu đồ cụ thể và diễn giải mối quan hệ có trách nhiệm.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào dùng biểu đồ theo thời gian, histogram và biểu đồ thanh xếp hạng.
- [ ] So sánh cách nhóm thời gian và khoảng giá trị để nhận ra xu hướng hoặc phân phối.
- [ ] Phân biệt tương quan dương, tương quan âm, không tương quan và quan hệ nhân quả.
- [ ] Vận dụng ngữ cảnh và giới hạn công cụ trước khi kết luận về mối quan hệ dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ các dạng biểu đồ nền tảng và cách chúng mã hóa dữ liệu bằng vị trí, chiều dài hoặc hình dạng. Nếu cần ôn lại, xem [Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm](./04-bon-dang-bieu-do-nen-tang-va-hinh-anh-gay-hieu-nham.md).

Hai ý cần nhớ: thời gian thường có thứ tự tự nhiên, còn các khoảng số trong phân phối phải được xác định rõ. Ngoài ra, cùng biến động không đồng nghĩa có quan hệ nhân quả.

## 4. Thử đoán trước

1. Nếu muốn biết chủ đề tin tức thay đổi ra sao mỗi ngày, bạn sẽ ưu tiên biểu đồ nào?
2. Biểu đồ nào gom chiều cao thành các khoảng để cho thấy số người trong mỗi khoảng?
3. Khi doanh thu kem và nhiệt độ cùng tăng, điều gì còn cần biết trước khi nói nhiệt độ gây ra doanh thu tăng?

## 5. Kiến thức cốt lõi

### 5.1. Theo dõi biến động theo thời gian

**Time series chart** (biểu đồ chuỗi thời gian) thể hiện giá trị thay đổi theo thời gian, thường trên trục ngang. Dùng nó khi dữ liệu được ghi theo ngày, tuần, tháng hoặc một nhịp thời gian khác và câu hỏi quan tâm đến diễn tiến. Ví dụ, ta có thể theo dõi sự thay đổi chủ đề tin tức mỗi ngày.

Độ chi tiết thời gian ảnh hưởng điều người đọc nhìn thấy. Dữ liệu theo ngày cho thấy biến động ngắn hạn; chuyển cách hiển thị sang tuần hoặc tháng có thể làm xu hướng dài hạn dễ nhận ra hơn. Việc nhóm thời gian không thay đổi bản chất dữ liệu, nhưng có thể che đi dao động nhỏ hoặc làm mượt chúng.

### 5.2. Histogram cho phân phối

**Histogram** (biểu đồ tần suất) chia một biến số thành các khoảng giá trị, rồi cho biết có bao nhiêu quan sát nằm trong mỗi khoảng. Nó trả lời câu hỏi dữ liệu phân bố ra sao, chứ không xếp hạng các danh mục độc lập. Ví dụ, histogram chiều cao của một nhóm người cho thấy số người thuộc từng khoảng chiều cao.

Với phạm vi giá trị hẹp, chẳng hạn chiều dài các loài khủng long trong một tập dữ liệu, có thể dùng histogram đơn giản với các khoảng rõ ràng. Số khoảng và độ rộng khoảng ảnh hưởng hình dạng phân phối nhìn thấy được; vì thế cần nêu đơn vị, ranh giới khoảng và tránh lựa chọn khoảng chỉ để nhấn mạnh một kết luận mong muốn.

### 5.3. Thanh xếp hạng

**Ranked bar chart** (biểu đồ thanh xếp hạng) sắp các nhóm theo giá trị để người đọc nhận ra nhóm cao nhất, thấp nhất và khoảng cách tương đối. Thanh ngang đặc biệt hữu ích khi nhãn dài vì chữ có thể đọc tự nhiên từ trái sang phải.

Quy tắc thường dùng là xếp từ lớn đến nhỏ. Ngoại lệ là khi danh mục có thứ tự tự nhiên cần giữ, chẳng hạn các nhóm độ tuổi theo thứ tự từ trẻ đến lớn. Khi ấy, thứ tự tuổi giúp người đọc hiểu tiến trình và không nên bị đảo chỉ để tạo thứ hạng theo số đo.

### 5.4. Tương quan và các kiểu quan hệ

**Correlation** (tương quan) trong thống kê là mức độ mà hai biến số thay đổi có liên quan với nhau. Tương quan dương nghĩa là một biến tăng thì biến kia có xu hướng tăng; tương quan âm nghĩa là một biến tăng thì biến kia có xu hướng giảm. Không có tương quan nghĩa là một biến thay đổi nhưng biến kia không thay đổi theo một mẫu liên hệ rõ rệt.

Ví dụ, khi nhiệt độ tăng, doanh thu kem cũng có thể tăng. Đây là một mối liên hệ quan sát được, chưa phải bằng chứng rằng nhiệt độ là nguyên nhân duy nhất. **Causation** (quan hệ nhân quả) là khi một sự kiện tạo ra một kết quả cụ thể; ví dụ sấm sét gây ra tiếng sét.

| Câu hỏi | Biểu diễn phù hợp | Điều cần lưu ý |
|---|---|---|
| Giá trị đổi theo ngày, tuần hay tháng ra sao? | Biểu đồ chuỗi thời gian | Nhóm thời gian khác nhau có thể làm nổi hoặc làm mờ dao động |
| Các giá trị tập trung ở những khoảng nào? | Histogram | Chọn khoảng rõ ràng và có đơn vị |
| Nhóm nào có giá trị lớn hơn? | Thanh xếp hạng | Giữ thứ tự tự nhiên nếu nó quan trọng |
| Hai biến thay đổi cùng nhau không? | Biểu đồ tương quan, thường là biểu đồ phân tán | Tương quan không chứng minh nhân quả |

### 5.5. Sơ đồ chọn câu hỏi phân tích

```mermaid
flowchart TD
    A["Bạn muốn trả lời điều gì?"] --> B["Diễn tiến theo thời gian"]
    A --> C["Phân phối một biến số"]
    A --> D["So sánh và xếp hạng nhóm"]
    A --> E["Mức liên hệ giữa hai biến"]
    B --> F["Biểu đồ chuỗi thời gian"]
    C --> G["Histogram"]
    D --> H["Biểu đồ thanh xếp hạng"]
    E --> I["Tương quan chưa chứng minh nguyên nhân"]
```

## 6. Giải thích chi tiết

### Chọn độ hạt thời gian

Hãy khớp khoảng thời gian với quyết định cần đưa ra. Nếu câu hỏi là chủ đề nào nổi lên trong từng ngày, xem theo ngày. Nếu cần thấy xu hướng dài hạn, chuyển sang tuần hoặc tháng có thể giảm nhiễu do dao động ngắn. Nên giữ khả năng quay lại mức chi tiết khi một biến động cần điều tra.

### Đọc phân phối, không chỉ nhìn một giá trị

Histogram cho thấy hình dạng tổng thể: các giá trị tập trung ở đâu, khoảng nào có nhiều quan sát. Nó không cho biết từng cá nhân cụ thể trong mỗi khoảng. Hai histogram từ cùng dữ liệu nhưng khác độ rộng khoảng có thể trông khác nhau, vì vậy người phân tích cần giải thích cách chia khoảng và kiểm tra xem kết luận có ổn định không.

> [!TIP] Mẹo chọn biểu đồ
> Hãy viết câu hỏi thành một động từ: theo dõi, phân phối, xếp hạng hay liên hệ. Động từ thường gợi ý trực tiếp loại biểu đồ cần dùng.

### Tương quan chưa đủ để nói nguyên nhân

Hai biến có thể cùng tăng vì một yếu tố thứ ba, vì một chiến dịch đồng thời tác động đến cả hai, hoặc do sự trùng hợp. Cần kiểm tra mối liên hệ kỹ, xem xét ngữ cảnh và hỏi xem một cơ chế nhân quả có hợp lý hay không. Với dữ liệu quan sát, các yếu tố chưa đo lường có thể chưa được loại trừ. Công cụ phân tích phát hiện mẫu hình trong dữ liệu; nó không tự xác nhận mọi giả thuyết nhân quả.

> [!WARNING] Cảnh giác nhân quả
> Không viết “A làm B tăng” chỉ vì biểu đồ cho thấy A và B cùng tăng. Trước hết hãy diễn đạt đúng mức bằng “A và B có liên hệ trong dữ liệu quan sát”, sau đó xem xét thiết kế nghiên cứu và các yếu tố khác.

> [!NOTE] Xét ngữ cảnh
> Một lời giải thích nhân quả cần phù hợp với bối cảnh và cơ chế có thể xảy ra. Nếu doanh thu tăng đúng lúc có khuyến mãi, khuyến mãi có thể là một yếu tố liên quan; điều đó không chứng minh nhiệt độ không ảnh hưởng.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích theo dõi chủ đề tin tức mỗi ngày, chiều cao của một nhóm người và doanh thu của một số quầy kem cùng nhiệt độ. Các số dưới đây chỉ là tình huống giả định để minh họa, không phải thống kê thực tế.

1. **Chủ đề tin tức:** Câu hỏi là chủ đề thay đổi thế nào theo ngày và tuần. Dùng biểu đồ chuỗi thời gian, đặt ngày trên trục ngang và số lượt nhắc hoặc tỷ lệ chủ đề trên trục dọc. Xem theo ngày để nhận ra sự kiện ngắn hạn; nhóm theo tuần để xem xu hướng dài hơn.
2. **Chiều cao:** Câu hỏi là nhóm người có chiều cao phân bố ra sao. Chia chiều cao thành các khoảng cùng đơn vị, rồi đếm số người trong từng khoảng bằng histogram. Không dùng thanh xếp hạng nếu mục tiêu là hiểu hình dạng phân phối liên tục.
3. **Thứ hạng quầy:** Nếu mục tiêu là xếp quầy theo doanh thu, dùng thanh ngang và sắp từ doanh thu lớn đến nhỏ. Nếu muốn trình bày nhóm tuổi khách hàng theo lứa tuổi tự nhiên, giữ thứ tự tuổi thay vì sắp theo doanh thu.
4. **Nhiệt độ và kem:** Giả sử những ngày nóng hơn đồng thời có doanh thu kem cao hơn. Biểu đồ thể hiện tương quan dương. Giả sử thêm rằng một chương trình khuyến mãi diễn ra trong cùng thời gian và có thể làm doanh thu tăng. Khi đó, khuyến mãi là một yếu tố thứ ba cần xem xét. Chưa thể kết luận nhiệt độ là nguyên nhân duy nhất, cũng không thể từ ví dụ này kết luận nhiệt độ không có ảnh hưởng.

## 8. Thực hành

Một bảng dữ liệu giả định có cột ngày, lượt nhắc từng chủ đề tin tức, chiều cao của từng người trong một nhóm và doanh thu kem theo ngày. Bạn cần trình bày diễn biến tin tức, phân phối chiều cao, thứ hạng doanh thu theo nhóm quầy (nếu có) và mối liên hệ giữa nhiệt độ với doanh thu.

- [ ] Chọn biểu đồ cho diễn biến tin tức theo ngày và cách xem xu hướng dài hạn.
- [ ] Chọn biểu đồ cho phân phối chiều cao; nêu đơn vị và nguyên tắc chia khoảng.
- [ ] Chọn cách biểu diễn thứ hạng doanh thu; xử lý nhãn dài và thứ tự tự nhiên.
- [ ] Viết một câu diễn giải tương quan và một điều cần kiểm tra trước khi kết luận nhân quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Dùng biểu đồ chuỗi thời gian để theo dõi lượt nhắc theo ngày; nhóm theo tuần hoặc tháng để xem xu hướng dài hạn, lưu ý rằng nhóm có thể che biến động ngắn. Dùng histogram cho chiều cao, với các khoảng cùng đơn vị và ranh giới rõ. Dùng thanh ngang xếp từ doanh thu lớn đến nhỏ cho thứ hạng quầy; nếu một danh mục có thứ tự tự nhiên như độ tuổi thì giữ thứ tự đó. Với nhiệt độ và doanh thu, có thể nói hai biến có tương quan nếu chúng cùng thay đổi, nhưng cần xét khuyến mãi, thời điểm, ngữ cảnh và giới hạn dữ liệu trước khi nói biến này gây ra biến kia.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm biểu đồ chuỗi thời gian với histogram** — chuỗi thời gian giữ trật tự ngày tháng để đọc diễn tiến; histogram gom giá trị thành khoảng để đọc phân phối.
- **Nhầm histogram với thanh xếp hạng** — histogram có các khoảng số liền nhau; thanh xếp hạng so sánh nhóm/danh mục, thường được sắp theo giá trị.
- **Nhầm tương quan với nhân quả** — hai biến liên hệ không chứng minh biến này gây biến kia; tìm cơ chế, yếu tố thứ ba và bằng chứng phù hợp.
- **Nhầm thứ tự số với thứ tự tự nhiên** — thường xếp thanh lớn đến nhỏ, nhưng có thể giữ trình tự như độ tuổi khi thứ tự đó có ý nghĩa.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Tôi chọn biểu đồ chuỗi thời gian khi câu hỏi cần biết điều gì?
2. Histogram cho tôi biết gì mà một giá trị trung bình không thể hiện đầy đủ?
3. Khi nào tôi nên giữ thứ tự tự nhiên thay vì sắp thanh từ cao xuống thấp?
4. Tôi cần kiểm tra điều gì trước khi diễn giải một tương quan thành nguyên nhân?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn xem chủ đề tin tức thay đổi theo ngày và nhận ra xu hướng dài hạn. Lựa chọn nào phù hợp nhất?

A. Histogram theo số lượt nhắc  
B. Biểu đồ chuỗi thời gian, có thể nhóm tuần hoặc tháng  
C. Thanh xếp hạng theo ngày nhưng bỏ ngày trên trục  
D. Một giá trị trung bình cho toàn kỳ  

**Đáp án:** B. **Giải thích:** Biểu đồ chuỗi thời gian giữ trình tự thời gian; nhóm tuần hoặc tháng giúp thấy xu hướng dài hạn. Histogram mô tả phân phối, còn thứ hạng và trung bình không cho thấy diễn tiến.

### Câu 2

Bạn muốn biết chiều cao của một nhóm người tập trung trong những khoảng nào. Nên dùng gì?

A. Histogram với các khoảng chiều cao  
B. Biểu đồ thanh xếp hạng từng ngày  
C. Biểu đồ chuỗi thời gian  
D. Sơ đồ quy trình  

**Đáp án:** A. **Giải thích:** Histogram gom các giá trị chiều cao vào khoảng để mô tả phân phối. Các phương án còn lại không trả lời trực tiếp câu hỏi về phân phối một biến số.

### Câu 3

Một biểu đồ cho thấy nhiệt độ và doanh thu kem cùng tăng. Kết luận nào thận trọng nhất?

A. Nhiệt độ chắc chắn là nguyên nhân duy nhất  
B. Doanh thu kem làm nhiệt độ tăng  
C. Hai biến có thể có tương quan; cần xem ngữ cảnh và yếu tố khác  
D. Không có mối liên hệ nào  

**Đáp án:** C. **Giải thích:** Cùng tăng có thể cho thấy tương quan dương, nhưng chưa xác nhận nguyên nhân. Khuyến mãi hoặc yếu tố khác có thể cùng tác động; A và B khẳng định nhân quả không có đủ căn cứ, còn D phủ nhận quan sát.

### Câu 4

Bạn cần xếp doanh thu các quầy, nhưng tên quầy khá dài. Cách nào phù hợp nhất?

A. Histogram với khoảng tên quầy  
B. Biểu đồ chuỗi thời gian không có ngày  
C. Bảng chỉ ghi tổng chung  
D. Biểu đồ thanh ngang, sắp từ lớn đến nhỏ  

**Đáp án:** D. **Giải thích:** Thanh ngang giúp nhãn dài dễ đọc và việc sắp giảm dần thể hiện thứ hạng. Histogram dành cho phân phối số; chuỗi thời gian cần trục thời gian; tổng chung không cho thứ hạng.

### Câu 5

(Chọn nhiều) Những cách diễn giải nào đúng?

A. Tương quan dương: hai biến có xu hướng tăng cùng nhau  
B. Tương quan âm: một biến tăng thì biến kia có xu hướng giảm  
C. Không tương quan: hai biến chắc chắn luôn bất biến  
D. Quan hệ nhân quả: một sự kiện gây ra kết quả cụ thể  

**Đáp án:** A, B, D. **Giải thích:** A và B mô tả đúng hai hướng tương quan; D mô tả quan hệ nhân quả. C sai vì không tương quan nghĩa là không thấy mẫu liên hệ đáng kể, không phải mọi biến đều bất biến.

### Câu 6

Một nhóm dữ liệu có các nhóm độ tuổi cần được trình bày theo thứ tự từ trẻ đến lớn. Có nhất thiết phải sắp thanh theo giá trị lớn đến nhỏ không?

A. Có, mọi biểu đồ thanh đều phải sắp giảm dần  
B. Không, có thể giữ thứ tự tự nhiên của độ tuổi  
C. Có, nhưng chỉ với thanh ngang  
D. Không, vì độ tuổi không thể so sánh  

**Đáp án:** B. **Giải thích:** Thứ tự tự nhiên như độ tuổi là ngoại lệ hợp lý với quy tắc xếp giảm dần. Giữ thứ tự đó giúp người đọc hiểu tiến trình; các phương án còn lại áp đặt quy tắc cứng hoặc phủ nhận khả năng so sánh.

### Câu 7

(Đúng/Sai) Biểu đồ tương quan tự nó chứng minh rằng biến thứ nhất gây ra biến thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu đồ có thể cho thấy hai biến thay đổi liên quan, nhưng không xác nhận quan hệ nhân quả. Cần kiểm tra ngữ cảnh, cơ chế và các yếu tố khác.

### Câu 8

Nêu một khác biệt giữa tương quan và quan hệ nhân quả, đồng thời giải thích vì sao cần xét ngữ cảnh khi phân tích doanh thu kem và nhiệt độ.

**Đáp án:** Tương quan mô tả mức độ hai biến thay đổi có liên quan; quan hệ nhân quả nói rằng một sự kiện tạo ra kết quả cụ thể. Doanh thu kem và nhiệt độ có thể cùng tăng, nhưng khuyến mãi hoặc yếu tố khác cũng có thể ảnh hưởng doanh thu, nên không thể chỉ từ biểu đồ kết luận nhiệt độ là nguyên nhân duy nhất.

## 12. Tóm tắt kiến thức

- Biểu đồ chuỗi thời gian cho thấy dữ liệu thay đổi theo ngày, tuần hoặc tháng; điều chỉnh độ hạt thời gian để xem dao động ngắn hay xu hướng dài.
- Histogram gom một biến số thành các khoảng để biểu diễn phân phối, như chiều cao hoặc chiều dài.
- Biểu đồ thanh xếp hạng so sánh danh mục; dùng thanh ngang cho nhãn dài và thường sắp từ lớn đến nhỏ.
- Tương quan dương, âm hoặc không tương quan mô tả kiểu liên hệ giữa biến; tương quan không tự chứng minh nhân quả.
- Phân tích kỹ, xem ngữ cảnh và giới hạn công cụ trước khi kết luận nguyên nhân.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chọn biểu đồ theo kiểu dữ liệu: năm mối quan hệ dữ liệu và cây quyết định](./06-chon-bieu-do-theo-kieu-du-lieu-va-cay-quyet-dinh.md) để mở rộng cách ghép câu hỏi phân tích với kiểu dữ liệu và lựa chọn trực quan hóa.
