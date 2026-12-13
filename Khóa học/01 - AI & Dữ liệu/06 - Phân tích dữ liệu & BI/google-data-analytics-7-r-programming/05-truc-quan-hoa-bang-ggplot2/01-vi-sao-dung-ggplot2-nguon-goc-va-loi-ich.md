---
id: "gda-rprog--31"
title: "Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc"
description: "Giải thích vai trò của trực quan hóa, lợi ích và nguồn gốc ggplot2, đồng thời so sánh các lựa chọn biểu đồ trong R."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "ggplot2"]
objectives:
  - "Giải thích vai trò của trực quan hóa dữ liệu trong phân tích."
  - "Nêu lợi ích, khả năng và giới hạn cơ bản của ggplot2."
  - "So sánh ggplot2 với Base R, Plotly và RGL theo đặc điểm đã biết."
  - "Mô tả nguồn gốc Grammar of Graphics và vận dụng ggplot2 vào một biểu đồ đơn giản."
prerequisites:
  - "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
assessment: true
---

# Vì sao dùng ggplot2: lợi ích, thư viện khác và nguồn gốc

> [!SUMMARY] Tóm tắt nhanh
> Trực quan hóa giúp biến dữ liệu thành thông tin dễ nhìn, dễ trao đổi và có trọng tâm. Bài này giới thiệu lý do ggplot2 được dùng rộng rãi, những lựa chọn khác trong R và ý tưởng ngữ pháp đồ họa làm nền cho nó.

## 1. Tổng quan

Sau khi làm việc với khung dữ liệu và làm sạch dữ liệu, bước tiếp theo thường là xem dữ liệu có hình dạng và mối quan hệ gì. Một bảng có thể chứa nhiều hàng, nhưng biểu đồ giúp người đọc nhận ra xu hướng hoặc điểm đáng chú ý nhanh hơn. ggplot2 là một công cụ phổ biến trong R để tạo và tùy chỉnh các biểu đồ đó. Bài này đặt nền tảng khái niệm; bài kế tiếp sẽ đi vào các thành phần cụ thể và tạo biểu đồ đầu tiên.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của trực quan hóa dữ liệu trong phân tích.
- [ ] Nêu lợi ích, khả năng và giới hạn cơ bản của ggplot2.
- [ ] So sánh ggplot2 với Base R, Plotly và RGL theo đặc điểm đã biết.
- [ ] Mô tả nguồn gốc Grammar of Graphics và vận dụng ggplot2 vào một biểu đồ đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 4: thuật ngữ và đề kiểm tra](../04-lam-viec-voi-khung-du-lieu-va-lam-sach/09-on-tap-module-4.md). Hai ý cần nhớ: dữ liệu được tổ chức thành các biến (cột) và quan sát (hàng); làm sạch, sắp xếp, lọc hay tóm tắt dữ liệu giúp biểu đồ trả lời câu hỏi rõ hơn.

## 4. Thử đoán trước

1. Vì sao một biểu đồ có thể giúp phát hiện điều mà bảng số khó làm nổi bật?
2. Nếu cần biểu đồ tương tác hoặc biểu đồ 3D, hai thư viện nào trong R được nhắc đến?
3. Theo bạn, “ngữ pháp” có thể liên quan gì đến cách lắp ghép một biểu đồ?

## 5. Kiến thức cốt lõi

### 5.1. Trực quan hóa kể câu chuyện dữ liệu

**Data visualization** (trực quan hóa dữ liệu) là cách biểu diễn dữ liệu bằng hình ảnh như điểm, cột hoặc đường. Đây là một phần quan trọng trong phân tích vì hình ảnh phù hợp có thể truyền đạt ý nghĩa rõ ràng, hấp dẫn hơn và làm nổi bật thông tin chính.

“Kể câu chuyện” không có nghĩa là thêm thắt điều dữ liệu không chứng minh. Đó là chọn cách trình bày để người đọc thấy được điều cần xem xét, chẳng hạn xu hướng theo thời gian hoặc mối liên hệ giữa hai biến.

### 5.2. ggplot2 làm được gì?

**ggplot2** là một gói trực quan hóa dữ liệu phổ biến nhất trong R và thuộc **tidyverse** (bộ công cụ các gói R phối hợp với nhau). Gói này linh hoạt, hỗ trợ tạo nhiều loại biểu đồ từ đơn giản đến phức tạp, như biểu đồ phân tán, biểu đồ cột và biểu đồ đường.

Người dùng có thể tổ chức và biểu diễn các biến trong tập dữ liệu, rồi tùy chỉnh màu sắc, kích thước, bố cục, tiêu đề, chú thích và nhãn. Có thể thêm hoặc bớt chi tiết mà không làm thay đổi cấu trúc cơ bản của dữ liệu. ggplot2 cũng kết hợp tốt với toán tử pipe `%>%`, giúp nối bước xử lý dữ liệu với bước vẽ.

### 5.3. Các lựa chọn trực quan hóa trong R

R có khả năng vẽ biểu đồ tích hợp sẵn và nhiều thư viện bổ sung. Những điểm dưới đây chỉ nêu các đặc điểm đã xác định:

| Thư viện | Đặc điểm |
|---|---|
| Base R | Khả năng trực quan hóa được tích hợp sẵn trong R |
| ggplot2 | Gói phổ biến, linh hoạt; thuộc tidyverse |
| Plotly | Tạo biểu đồ tương tác |
| RGL | Tập trung vào biểu đồ 3D |
| Lattice | Tên một thư viện trực quan hóa phổ biến |
| Dygraphs | Tên một thư viện trực quan hóa phổ biến |
| Leaflet | Tên một thư viện trực quan hóa phổ biến |
| Highcharter | Tên một thư viện trực quan hóa phổ biến |
| Patchwork | Tên một thư viện trực quan hóa phổ biến |
| gganimate | Tên một thư viện trực quan hóa phổ biến |
| ggridges | Tên một thư viện trực quan hóa phổ biến |

Không cần ghi nhớ toàn bộ danh sách ngay. Hãy bắt đầu bằng nhu cầu: cần biểu đồ tương tác, biểu đồ 3D, hay muốn dùng cách xây dựng biểu đồ phổ biến trong hệ sinh thái tidyverse?

### 5.4. Nguồn gốc của “ngữ pháp đồ họa”

Hadley Wickham tạo ggplot2 vào năm 2005, lấy cảm hứng từ cuốn *The Grammar of Graphics* (1999) của Leland Wilkinson. “gg” viết tắt của **Grammar of Graphics** (ngữ pháp đồ họa).

Có thể hình dung ngữ pháp của ngôn ngữ giúp ghép từ thành câu; ngữ pháp đồ họa giúp lắp biểu đồ từ các thành phần. Thay vì xem biểu đồ là một hình ảnh cố định, ta mô tả dữ liệu và cách biểu diễn rồi kết hợp chúng. Bài kế tiếp sẽ giải thích cụ thể các thành phần này.

### 5.5. Mạch từ dữ liệu đến biểu đồ

Quy trình khái quát gồm xác định câu hỏi, chọn biến phù hợp và biểu diễn biến bằng một dạng hình ảnh. Chi tiết về thẩm mỹ, hình học, nhãn và các thành phần khác sẽ được học ở bài sau.

```mermaid
flowchart LR
    A["Câu hỏi phân tích"] --> B["Chọn dữ liệu và biến"]
    B --> C["Chọn cách biểu diễn"]
    C --> D["Tùy chỉnh biểu đồ"]
    D --> E["Truyền đạt thông tin"]
```

## 6. Giải thích chi tiết

### 6.1. Vì sao trực quan hóa quan trọng?

Trong phân tích, con số và bảng vẫn cần thiết, nhưng chúng không phải lúc nào cũng cho thấy cấu trúc ngay lập tức. Một biểu đồ phù hợp có thể làm xu hướng hoặc điểm khác biệt dễ nhận ra hơn. Điều này hỗ trợ cả việc phân tích lẫn việc truyền đạt kết quả cho người khác.

Biểu đồ không tự động tạo ra kết luận đúng. Người phân tích vẫn phải chọn biến và loại biểu đồ phù hợp, xem xét chất lượng dữ liệu, rồi diễn giải trong bối cảnh. Nếu chọn sai cách biểu diễn, người xem có thể hiểu nhầm.

> [!TIP] Bắt đầu từ câu hỏi
> Trước khi chọn biểu đồ, hãy viết câu hỏi muốn trả lời. “Doanh số thay đổi theo tháng ra sao?” gợi ý xem xét thời gian; “Hai đại lượng có liên hệ không?” gợi ý xem xét hai biến định lượng.

### 6.2. Lợi ích thực tế của ggplot2

ggplot2 giúp kết hợp phân tích và trực quan hóa nhanh chóng, đồng thời là một cách học thêm kỹ năng R. Khi dữ liệu đầu vào thay đổi và mã được chạy lại, biểu đồ được tạo lại từ dữ liệu mới. Vì vậy biểu đồ có thể phản ánh thay đổi trong dữ liệu mà không cần vẽ lại thủ công.

Cần hiểu chính xác điểm này: ggplot2 không nhất thiết tự cập nhật tức thời khi một tệp bên ngoài thay đổi. Mã phải được chạy lại, và dữ liệu mới phải được nạp hoặc cập nhật trong phiên làm việc. Lợi thế là quy trình vẽ được ghi thành mã, có thể lặp lại và chỉnh sửa.

Chỉ cần viết mã và chạy lệnh, người học có thể tạo biểu đồ trực quan, rồi thêm chi tiết như màu sắc, kích thước hoặc nhãn. Tuy nhiên, “đẹp” không đồng nghĩa với “đúng” hay “dễ hiểu”. Một thiết kế rõ ràng cần phục vụ câu hỏi, tránh trang trí gây nhiễu và không làm sai lệch cách đọc dữ liệu.

> [!WARNING] Đừng suy diễn quá mức
> Biểu đồ làm nổi bật mẫu hình, nhưng một mối liên hệ nhìn thấy được chưa đủ để kết luận nguyên nhân. Luôn đối chiếu dữ liệu và bối cảnh trước khi kể câu chuyện.

### 6.3. Khi nào chọn thư viện nào?

Base R là lựa chọn có sẵn mà không cần dựa vào một gói ngoài để bắt đầu vẽ. ggplot2 phù hợp khi muốn một cách làm linh hoạt, phối hợp với tidyverse và có thể thêm hoặc bớt các chi tiết. Nếu yêu cầu cụ thể là tương tác, ghi nhớ Plotly; nếu cần biểu diễn 3D, ghi nhớ RGL. Với Lattice, Dygraphs, Leaflet, Highcharter, Patchwork, gganimate và ggridges, bài này chỉ giới thiệu tên; hãy tra cứu tài liệu phù hợp trước khi chọn cho một nhiệm vụ cụ thể.

> [!NOTE] Mẹo chọn công cụ
> Chọn theo câu hỏi, dạng dữ liệu, người xem và đầu ra cần có. Đừng chọn chỉ vì thư viện có nhiều tính năng; công cụ vừa đủ thường giúp thông điệp dễ đọc hơn.

### 6.4. Pipe và quy trình làm việc

Pipe `%>%` thường được dùng để chuyển kết quả của một bước xử lý sang bước tiếp theo. Khi kết hợp xử lý dữ liệu với trực quan hóa, chuỗi mã có thể dễ theo dõi hơn. Pipe không làm thay đổi dữ liệu một cách thần kỳ; nó chỉ giúp diễn tả thứ tự thao tác. Việc dùng pipe và cách viết mã dễ đọc đã được giới thiệu ở bài về pipe trong Module 3.

## 7. Ví dụ minh họa

Giả sử một nhà phân tích muốn xem chiều dài mỏ và chiều dài vây của các chim cánh cụt trong bộ dữ liệu penguins. Mục tiêu chỉ là quan sát mối liên hệ giữa hai biến định lượng; ví dụ này chưa đưa ra kết quả thống kê hay kết luận từ dữ liệu.

1. Nạp ggplot2 và dữ liệu penguins từ gói palmerpenguins. Tên cột cần dùng là `bill_length_mm` và `flipper_length_mm`.
2. Chọn biểu đồ phân tán vì mỗi hàng là một quan sát, còn hai trục biểu diễn hai biến định lượng.
3. Chạy mã để tạo biểu đồ:

```r
library(ggplot2)
library(palmerpenguins)

ggplot(data = penguins, mapping = aes(x = bill_length_mm, y = flipper_length_mm)) +
  geom_point()
```

4. Đọc hình: mỗi điểm biểu diễn một quan sát. Trục ngang dùng chiều dài mỏ tính bằng milimét; trục đứng dùng chiều dài vây tính bằng milimét. Ta có thể tìm xem các điểm tạo thành xu hướng hay cụm nào, nhưng cần phân tích thêm trước khi kết luận.
5. Lý do chọn ggplot2 là mã nêu rõ dữ liệu, biến và dạng biểu diễn; sau này có thể thêm nhãn, màu hoặc lớp biểu đồ mà không sửa cấu trúc dữ liệu gốc.

Nếu chạy mã trong môi trường mới, cần cài các gói tương ứng trước. Ví dụ trên không nêu số liệu hay kết quả cụ thể của bộ dữ liệu.

## 8. Thực hành

Bạn cần trình bày cho nhóm một biểu đồ giúp xem liệu hai đại lượng đo được có liên hệ với nhau hay không. Hãy tự chọn một bộ dữ liệu phù hợp, rồi hoàn thành checklist:

- [ ] Viết câu hỏi mà biểu đồ cần trả lời.
- [ ] Chọn hai biến định lượng trong dữ liệu.
- [ ] Chọn loại biểu đồ phù hợp và giải thích lựa chọn.
- [ ] Nêu một lợi ích của việc dùng ggplot2 cho biểu đồ đó.
- [ ] Nếu yêu cầu là tương tác hoặc 3D, xác định thư viện nào trong các thư viện đã học có đặc điểm phù hợp.
- [ ] Nêu một điều không thể kết luận chỉ từ hình ảnh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu trả lời hợp lý có thể chọn câu hỏi “Hai đại lượng đo được có biến thiên cùng nhau không?”, dùng biểu đồ phân tán cho hai biến định lượng, và chọn ggplot2 vì có thể xây dựng biểu đồ từ dữ liệu rồi tùy chỉnh nhãn hoặc màu. Nếu cần tương tác, Plotly được nêu là lựa chọn tương tác; nếu cần biểu đồ 3D, RGL tập trung vào 3D. Biểu đồ có thể gợi ý một mối liên hệ, nhưng tự nó không chứng minh quan hệ nhân quả. Câu trả lời cụ thể phụ thuộc bộ dữ liệu và mục tiêu trình bày.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trực quan hóa với trang trí** — mục tiêu chính là làm ý nghĩa và thông tin quan trọng rõ hơn; màu sắc hay kích thước chỉ hữu ích khi hỗ trợ cách đọc.
- **Nhầm ggplot2 tự cập nhật với biểu đồ được tạo lại khi chạy mã** — dữ liệu thay đổi cần được nạp hoặc cập nhật và mã chạy lại để biểu đồ phản ánh dữ liệu mới.
- **Nhầm mọi thư viện đều có cùng mục đích** — Plotly được nêu cho biểu đồ tương tác, RGL tập trung vào 3D; không tự gán công dụng cho các tên thư viện còn lại.
- **Nhầm thấy mẫu hình là đã chứng minh nguyên nhân** — biểu đồ hỗ trợ khám phá và truyền đạt; kết luận cần thêm bằng chứng và bối cảnh.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vài câu cho mỗi gợi ý:

1. Trực quan hóa dữ liệu giúp ích cho phân tích và truyền đạt kết quả như thế nào?
2. ggplot2 là gì, và có thể dùng nó để tạo hoặc tùy chỉnh những gì?
3. Hãy phân biệt Base R, ggplot2, Plotly và RGL bằng đặc điểm đã học.
4. Vì sao ý tưởng Grammar of Graphics được ví như ngữ pháp của ngôn ngữ?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò nào phù hợp nhất với trực quan hóa dữ liệu trong phân tích?

A. Làm nổi bật thông tin quan trọng và truyền đạt ý nghĩa rõ ràng  
B. Thay thế hoàn toàn việc kiểm tra chất lượng dữ liệu  
C. Tự xác định nguyên nhân của mọi xu hướng  
D. Thay thế mọi thao tác xử lý dữ liệu  

**Đáp án:** A. **Giải thích:** Biểu đồ giúp truyền đạt và làm nổi bật thông tin; nó không tự kiểm tra dữ liệu, chứng minh nguyên nhân hay thay thế mọi bước phân tích.

### Câu 2

Đặc điểm nào được gắn với Plotly trong các thư viện trực quan hóa của R?

A. Tích hợp sẵn trong R  
B. Tập trung vào biểu đồ 3D  
C. Tạo biểu đồ tương tác  
D. Là tên khác của ggplot2  

**Đáp án:** C. **Giải thích:** Plotly được nêu là thư viện tạo biểu đồ tương tác. Base R tích hợp sẵn; RGL tập trung vào 3D; ggplot2 là một gói riêng.

### Câu 3

Ai tạo ra ggplot2 vào năm nào?

A. Leland Wilkinson, năm 1999  
B. Hadley Wickham, năm 2005  
C. Hadley Wickham, năm 1999  
D. Leland Wilkinson, năm 2005  

**Đáp án:** B. **Giải thích:** Hadley Wickham tạo ggplot2 năm 2005. Cuốn *The Grammar of Graphics* của Leland Wilkinson xuất bản năm 1999 và là nguồn cảm hứng.

### Câu 4

(Chọn nhiều) Những khả năng nào được mô tả là lợi ích hoặc chức năng của ggplot2?

A. Tạo biểu đồ phân tán, cột và đường  
B. Tự chứng minh quan hệ nhân quả từ biểu đồ  
C. Tùy chỉnh màu sắc, kích thước và nhãn  
D. Thêm hoặc bớt chi tiết mà không đổi cấu trúc dữ liệu cơ bản  

**Đáp án:** A, C, D. **Giải thích:** ggplot2 hỗ trợ nhiều dạng biểu đồ và tùy chỉnh, thêm bớt chi tiết. Biểu đồ không tự chứng minh quan hệ nhân quả.

### Câu 5

(Đúng/Sai) Khi dữ liệu thay đổi, ggplot2 có thể tạo lại biểu đồ theo dữ liệu mới sau khi mã được chạy lại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy trình bằng mã có thể được chạy lại để biểu đồ phản ánh dữ liệu đã cập nhật; điều đó không đồng nghĩa biểu đồ tự cập nhật tức thời khi một tệp bên ngoài thay đổi.

### Câu 6

Công cụ nào tập trung vào biểu đồ 3D theo đặc điểm đã học?

A. Lattice  
B. Base R  
C. Plotly  
D. RGL  

**Đáp án:** D. **Giải thích:** RGL được nêu là thư viện tập trung vào biểu đồ 3D. Plotly gắn với biểu đồ tương tác; Base R có chức năng trực quan hóa tích hợp.

### Câu 7

Vì sao tên ggplot2 gắn với Grammar of Graphics?

**Đáp án:** “gg” là viết tắt của Grammar of Graphics, tức ngữ pháp đồ họa. Ý tưởng này ví việc lắp biểu đồ từ các thành phần với cách ngữ pháp giúp ghép từ thành câu.

### Câu 8

Nêu một lý do trực quan hóa quan trọng trong phân tích dữ liệu và một giới hạn cần nhớ khi diễn giải biểu đồ.

**Đáp án:** Trực quan hóa giúp truyền đạt ý nghĩa dữ liệu rõ ràng và làm nổi bật thông tin chính. Tuy nhiên, một mẫu hình trên biểu đồ tự nó không chứng minh nguyên nhân.

## 12. Tóm tắt kiến thức

- Trực quan hóa giúp hiểu và truyền đạt dữ liệu rõ ràng, đồng thời làm nổi bật thông tin quan trọng.
- ggplot2 là gói phổ biến thuộc tidyverse, linh hoạt để tạo nhiều dạng biểu đồ và tùy chỉnh chi tiết.
- Base R có chức năng trực quan hóa tích hợp; Plotly gắn với biểu đồ tương tác; RGL tập trung vào 3D.
- Hadley Wickham tạo ggplot2 năm 2005, lấy cảm hứng từ *The Grammar of Graphics* (1999) của Leland Wilkinson.
- Biểu đồ có thể được tạo lại từ dữ liệu mới khi chạy mã; biểu đồ hỗ trợ khám phá chứ không tự chứng minh nguyên nhân.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
2. [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Các thành phần của ggplot2 và biểu đồ đầu tiên](./02-thanh-phan-cua-ggplot2-va-bieu-do-dau-tien.md) để tìm hiểu cách các thành phần kết hợp và tạo nên một biểu đồ ggplot2.
