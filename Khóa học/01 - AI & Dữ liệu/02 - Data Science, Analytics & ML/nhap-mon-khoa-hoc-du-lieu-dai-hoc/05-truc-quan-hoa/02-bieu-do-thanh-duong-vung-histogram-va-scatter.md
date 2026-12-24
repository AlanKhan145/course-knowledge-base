---
id: "nmkhdl--20"
title: "Biểu đồ thanh, đường, vùng, histogram và scatter"
description: "Chọn, đọc và tạo biểu đồ thanh, đường, vùng, histogram và scatter phù hợp với câu hỏi dữ liệu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "truc-quan-hoa", "bieu-do", "phan-tich-du-lieu"]
objectives:
  - "Giải thích cấu tạo và mục đích của biểu đồ thanh, đường, vùng, histogram và scatter."
  - "So sánh biểu đồ thanh với histogram và chọn cách trình bày phù hợp với loại dữ liệu."
  - "Vận dụng biểu đồ đường, vùng và scatter để khám phá xu hướng, phân phối và quan hệ."
  - "Nhận biết giới hạn của thanh chồng, bins và histogram lề khi diễn giải dữ liệu."
prerequisites:
  - "Chọn biểu đồ theo mục tiêu"
assessment: true
---

# Biểu đồ thanh, đường, vùng, histogram và scatter

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách dùng các biểu đồ phổ biến để so sánh danh mục, theo dõi xu hướng, xem phân phối và khảo sát quan hệ giữa hai biến. Chọn đúng biểu đồ giúp người đọc nhìn ra cấu trúc dữ liệu mà không nhầm danh mục với khoảng số liên tục.

## 1. Tổng quan

Sau khi xác định mục tiêu trực quan hóa, bước tiếp theo là chọn hình thức biểu đồ thể hiện dữ liệu rõ nhất. Một bảng doanh thu theo nhóm sản phẩm cần cách đọc khác với chuỗi doanh thu hàng ngày hoặc phân phối điểm số. Bài này tập trung vào biểu đồ thanh, đường, vùng, histogram và scatter, là các công cụ nền tảng để mô tả dữ liệu. Các biểu đồ phức tạp hơn như violin, heatmap và tree map sẽ được học trong [Box, violin, heatmap, đồ thị, tree map và đa chiều](./03-box-violin-heatmap-do-thi-tree-map-va-da-chieu.md).

## 2. Mục tiêu học tập

- [ ] Giải thích cấu tạo và mục đích của biểu đồ thanh, đường, vùng, histogram và scatter.
- [ ] So sánh biểu đồ thanh với histogram và chọn cách trình bày phù hợp với loại dữ liệu.
- [ ] Vận dụng biểu đồ đường, vùng và scatter để khám phá xu hướng, phân phối và quan hệ.
- [ ] Nhận biết giới hạn của thanh chồng, bins và histogram lề khi diễn giải dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Chọn biểu đồ theo mục tiêu](./01-chon-bieu-do-theo-muc-tieu.md), giúp nối câu hỏi phân tích với dạng biểu đồ. Hãy nhớ rằng **biến độc lập** là biến dùng để chia nhóm hoặc đặt trên trục giải thích, còn **biến phụ thuộc** là đại lượng được đo hoặc quan sát theo từng nhóm. Trục ngang thường là trục X, trục dọc là trục Y; cần đọc nhãn và đơn vị của cả hai trước khi kết luận.

## 4. Thử đoán trước

1. Nếu muốn so sánh số đơn hàng giữa các danh mục sản phẩm, bạn sẽ chọn biểu đồ thanh hay histogram? Vì sao?
2. Khi nối các điểm theo thời gian bằng một đường, điều gì khiến thứ tự điểm quan trọng?
3. Scatter plot có thể cho thấy hai biến cùng biến đổi, nhưng liệu điều đó tự chứng minh một biến gây ra biến kia không?

## 5. Kiến thức cốt lõi

### 5.1. Biểu đồ thanh và biểu đồ cột

**Bar chart** (biểu đồ thanh) dùng một trục cho các danh mục đang so sánh và trục kia cho giá trị đo được. Trục danh mục biểu diễn biến độc lập; chiều dài hoặc chiều cao thanh mã hóa biến phụ thuộc. Tên gọi **column chart** (biểu đồ cột) thường chỉ biến thể có thanh dựng đứng. Biểu đồ thanh có thể dùng để theo dõi một hoặc một vài đại lượng theo thời gian khi các mốc thời gian được xem như những danh mục riêng, nhưng nếu nhấn mạnh diễn tiến liên tục thì biểu đồ đường thường dễ đọc hơn.

Biểu đồ cột phù hợp khi cần so sánh một số mục trong một phạm vi giá trị, nhất là giá trị giữa các danh mục hoặc các mục con riêng lẻ. Các danh mục là rời rạc: chẳng hạn loại sản phẩm, khu vực hay tên lớp. Khoảng trống giữa các thanh nhắc người đọc rằng mỗi thanh là một nhóm tách biệt.

### 5.2. Thanh ngang và thanh chồng

**Horizontal bar chart** (biểu đồ thanh ngang) đặt danh mục trên trục Y và giá trị trên trục X. Mỗi thanh kéo từ trái sang phải, độ dài tương ứng với giá trị của danh mục. Hướng ngang thuận tiện khi nhãn danh mục dài hoặc cần xếp nhiều nhóm; trong Matplotlib, hàm `barh()` tạo dạng này.

**Stacked bar chart** (biểu đồ thanh chồng) chia một thanh tổng thành các đoạn tương ứng với những thuộc tính hoặc nhóm con. Mỗi đoạn được đặt tiếp sau đoạn trước, vì vậy tổng chiều dài thanh bằng tổng các giá trị thành phần. Cách này cho thấy đồng thời tổng theo từng nhóm và phần đóng góp của mỗi nhóm con. Nó lý tưởng khi cần so sánh tổng giữa các thanh đã phân đoạn, nhưng phần ở giữa khó so sánh chính xác nếu không cùng chung mốc bắt đầu.

### 5.3. Biểu đồ đường

**Line chart** (biểu đồ đường) nối các điểm dữ liệu trên hệ tọa độ Cartesian, thường đặt thời gian hoặc chuỗi khoảng thời gian trên trục X và giá trị định lượng trên trục Y. Nó phù hợp với dữ liệu liên tục hoặc chuỗi có thứ tự, giúp thấy xu hướng và sự thay đổi theo thời gian. Đường nối hàm ý có thể diễn giải sự biến đổi giữa các điểm; không nên dùng tùy tiện cho danh mục không có thứ tự tự nhiên.

### 5.4. Biểu đồ vùng

**Area chart** (biểu đồ vùng) dựa trên biểu đồ đường nhưng tô màu hoặc tô bóng vùng giữa trục X và đường. Vùng tô làm nổi bật độ lớn tích lũy hoặc mức biến đổi của một hay nhiều chuỗi. Khi có nhiều chuỗi, dạng vùng xếp chồng có thể nhấn mạnh tổng theo thời gian và các phần cấu thành; tuy nhiên, vùng phía trên có thể khó so sánh vì đường nền của nó thay đổi. Trong Matplotlib có thể dùng `stackplot()` cho vùng xếp chồng, hoặc tô màu vùng giữa hai đường.

### 5.5. Histogram và bins

**Histogram** (biểu đồ tần suất) biểu diễn phân phối của dữ liệu số, đặc biệt hữu ích để ước tính hình dạng phân phối của một biến liên tục. Trục ngang được chia thành **bins** (khoảng giá trị); mỗi cột đếm số quan sát rơi vào một khoảng. Vì cột đại diện cho khoảng số liền nhau, chúng thường chạm nhau. Khác với biểu đồ thanh, histogram không so sánh các danh mục rời rạc.

Muốn tạo histogram, xác định các khoảng bins rồi đếm số giá trị trong mỗi khoảng. Độ rộng và ranh giới bins ảnh hưởng hình dạng nhìn thấy: quá rộng có thể che cấu trúc, quá hẹp có thể tạo nhiều dao động nhỏ. Histogram cho cái nhìn phân phối, không tự cho biết nguyên nhân của phân phối.

### 5.6. Scatter plot và histogram lề

**Scatter plot** (biểu đồ phân tán) đặt mỗi quan sát thành một điểm trên hai trục, mỗi trục tương ứng một biến. Nó giúp tìm mẫu quan hệ, xu hướng, cụm điểm hoặc điểm bất thường. Trong bài toán hồi quy, X và Y thường là hai biến liên tục. Scatter cũng có thể hỗ trợ khám phá cụm hoặc phát hiện ngoại lệ, nhưng chỉ trực quan hóa hai biến cùng lúc có thể bỏ qua yếu tố khác.

**Marginal histogram** (histogram lề) đặt histogram dọc theo mỗi trục của scatter plot. Histogram phía trên hoặc bên cạnh tóm tắt phân phối riêng của từng biến, trong khi vùng scatter cho thấy quan hệ giữa chúng. Nhờ vậy người đọc vừa xem được hình dạng phân phối của từng biến vừa đánh giá mối liên hệ giữa hai biến.

| Biểu đồ | Dữ liệu và câu hỏi chính | Cách đọc trọng tâm |
|---|---|---|
| Thanh/cột | Danh mục rời rạc; nhóm nào lớn hơn? | So sánh độ dài hoặc chiều cao |
| Thanh chồng | Tổng theo nhóm và thành phần là gì? | Đọc tổng và từng đoạn |
| Đường | Đại lượng thay đổi theo thứ tự hoặc thời gian ra sao? | Hướng và độ dốc của đường |
| Vùng | Mức độ hoặc tổng tích lũy biến đổi thế nào? | Diện tích tô và đường biên |
| Histogram | Một biến số phân bố ra sao? | Số quan sát theo bins |
| Scatter | Hai biến biến đổi cùng nhau thế nào? | Hình dạng đám điểm và xu hướng |

## 6. Giải thích chi tiết

### Danh mục và khoảng số là hai cấu trúc khác nhau

Trên biểu đồ cột, mỗi vị trí thường là một danh mục. Có thể đổi thứ tự danh mục mà không làm biến đổi ý nghĩa của từng giá trị. Histogram lại chia miền số thành các khoảng liên tiếp; đổi ranh giới bins có thể đổi cách nhìn phân phối. Vì thế, nếu dữ liệu là số lượng đơn hàng theo loại sản phẩm, dùng thanh; nếu dữ liệu là thời gian giao hàng của từng đơn, histogram có thể cho biết các giá trị tập trung ở đâu.

### Đọc thanh chồng cẩn thận

Thanh chồng giúp xem tổng và thành phần cùng lúc. Nếu mục tiêu chính là so sánh tỷ trọng, có thể chuẩn hóa mỗi thanh thành 100%, nhưng khi đó chiều dài thanh không còn biểu diễn tổng ban đầu. Khi thành phần có nhiều đoạn hoặc màu khó phân biệt, người đọc có thể khó ước lượng từng phần. Hãy giữ thứ tự màu nhất quán và ghi chú giải rõ.

> [!TIP] Mẹo đọc nhanh
> Trước khi diễn giải, xác định điểm bắt đầu của từng đoạn. Đoạn đầu thường dễ so sánh hơn vì cùng bắt đầu từ trục; các đoạn giữa cần đọc theo vị trí đầu và cuối, không chỉ nhìn chiều dài.

### Đường và vùng hàm ý liên tục

Biểu đồ đường hữu ích khi thứ tự điểm có ý nghĩa, như ngày, tháng hoặc các bước đo liên tiếp. Nếu chỉ có các nhóm độc lập, đường nối có thể khiến người đọc tưởng có giá trị trung gian giữa hai nhóm. Vùng tô làm thay đổi trọng tâm từ vị trí đường sang cả diện tích, nên cần tránh tô quá nhiều chuỗi gây che khuất. Với nhiều chuỗi, màu sắc và thứ tự chồng cần nhất quán.

> [!WARNING] Cảnh báo bins
> Hình dạng histogram phụ thuộc cách chia khoảng. Khi so sánh hai nhóm, hãy dùng cùng ranh giới bins và cùng quy ước trục; nếu không, khác biệt có thể đến từ cách vẽ thay vì dữ liệu.

### Tương quan không đồng nghĩa nhân quả

Scatter có thể gợi ý mối quan hệ dương, âm, phi tuyến hoặc gần như không có mẫu rõ. Một cụm điểm cũng có thể chứa ngoại lệ hoặc nhiều nhóm con. Dù hai biến có xu hướng cùng tăng, biểu đồ không chứng minh biến này gây ra biến kia; cần thiết kế phân tích và kiểm tra thêm. Histogram lề bổ sung phân phối từng trục, nhưng không thay thế việc quan sát chính đám điểm.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn trình bày số đơn hàng của ba loại sản phẩm, số đơn theo ngày, thời gian xử lý mỗi đơn và quan hệ giữa số mặt hàng trong đơn với thời gian xử lý.

1. **So sánh loại sản phẩm:** dùng biểu đồ cột vì loại sản phẩm là danh mục rời rạc, còn số đơn là giá trị đo. Cột cao hơn biểu thị nhóm có nhiều đơn hơn.
2. **Theo dõi số đơn theo ngày:** dùng biểu đồ đường vì ngày có thứ tự và mục tiêu là thấy xu hướng thay đổi. Nếu muốn làm nổi bật mức tích lũy, có thể dùng vùng, nhưng cần giữ trục và chú giải rõ.
3. **Xem thời gian xử lý:** dùng histogram. Chia các khoảng thời gian rồi đếm số đơn trong mỗi khoảng để thấy nơi dữ liệu tập trung và mức độ phân tán.
4. **Khảo sát số mặt hàng và thời gian xử lý:** dùng scatter, mỗi đơn là một điểm. Nếu điểm có xu hướng đi lên, hai biến có thể cùng tăng trong dữ liệu này; kết luận đó chưa cho biết số mặt hàng là nguyên nhân duy nhất.
5. **Bổ sung phân phối:** thêm histogram lề để xem riêng phân phối số mặt hàng và thời gian xử lý, đồng thời giữ scatter để quan sát quan hệ giữa chúng.

## 8. Thực hành

Một thư viện có số lượt mượn theo thể loại sách, lượt mượn từng tháng, thời lượng mượn của từng lượt và mối quan hệ giữa số trang sách với thời lượng mượn. Hãy tự chọn biểu đồ và giải thích ngắn.

- [ ] Chọn biểu đồ để so sánh thể loại.
- [ ] Chọn biểu đồ để nhận ra xu hướng theo tháng.
- [ ] Chọn biểu đồ để xem phân phối thời lượng mượn.
- [ ] Chọn biểu đồ để khảo sát quan hệ số trang và thời lượng.
- [ ] Nêu một giới hạn trong cách diễn giải biểu đồ bạn chọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Thể loại: biểu đồ thanh hoặc cột, vì thể loại là danh mục rời rạc.
- Theo tháng: biểu đồ đường, vì tháng có thứ tự và câu hỏi nhấn mạnh xu hướng.
- Thời lượng: histogram, vì đây là một biến số cần xem phân phối qua các bins.
- Số trang và thời lượng: scatter, vì mỗi lượt mượn cung cấp một cặp giá trị.
- Giới hạn: xu hướng trên scatter không chứng minh quan hệ nhân quả; hình dạng histogram phụ thuộc ranh giới bins.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biểu đồ thanh với histogram** — thanh so sánh danh mục rời rạc; histogram đếm số trong các khoảng của một biến số.
- **Nhầm đường nối với bằng chứng liên tục** — chỉ nối khi thứ tự hoặc diễn tiến giữa các điểm có ý nghĩa.
- **Nhầm diện tích tô với giá trị từng thành phần** — vùng chồng có thể làm khó so sánh phần nằm phía trên.
- **Nhầm tương quan với nguyên nhân** — scatter cho thấy mẫu đồng biến, không tự xác định cơ chế gây ra mẫu đó.

## 10. Giải thích bằng lời của bạn

1. Khi nào biểu đồ thanh ngang có lợi thế hơn cột đứng?
2. Vì sao histogram cần bins, và thay đổi bins có thể ảnh hưởng điều gì?
3. Biểu đồ vùng bổ sung gì so với biểu đồ đường?
4. Histogram lề giúp đọc scatter plot theo cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần so sánh số lượng của các danh mục sản phẩm rời rạc. Biểu đồ nào phù hợp nhất?

A. Histogram với bins bằng nhau  
B. Biểu đồ cột, mỗi cột ứng với một danh mục  
C. Scatter với hai trục số  
D. Biểu đồ vùng nối các danh mục bằng đường tô  

**Đáp án:** B. **Giải thích:** Cột so sánh giá trị giữa danh mục rời rạc; histogram dành cho khoảng của biến số.

### Câu 2

Đặc điểm nào mô tả đúng biểu đồ thanh ngang?

A. Danh mục nằm trên trục X, còn giá trị được mã hóa bằng màu nền  
B. Mỗi cột liền nhau đếm quan sát trong khoảng liên tục  
C. Danh mục nằm trên trục Y, giá trị trên trục X và độ dài thanh biểu thị giá trị  
D. Hai biến liên tục được đặt thành các điểm trên hệ tọa độ  

**Đáp án:** C. **Giải thích:** Thanh ngang đặt danh mục trên Y, giá trị trên X; độ dài thanh tương ứng giá trị.

### Câu 3

Một biểu đồ có các thanh phân đoạn nối tiếp nhau, mỗi phân đoạn là một nhóm con. Nhận định nào đúng? (chọn nhiều)

A. Tổng thanh bằng tổng các giá trị phân đoạn  
B. Trục ngang bắt buộc phải là thời gian liên tục  
C. Có thể quan sát thành phần và so sánh tổng giữa các nhóm  
D. Mỗi phân đoạn luôn bắt đầu tại cùng một mốc trục  

**Đáp án:** A, C. **Giải thích:** Thanh chồng cộng các thành phần để tạo tổng; các đoạn sau bắt đầu từ đoạn trước, không cùng mốc.

### Câu 4

Đúng hay sai: Histogram thường dùng các cột cho những danh mục độc lập, và thứ tự danh mục có thể tùy ý như biểu đồ thanh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Histogram chia miền số thành các bins liên tiếp, không phải danh mục rời rạc có thứ tự tùy ý.

### Câu 5

Trong biểu đồ đường theo thời gian, trục X và trục Y thường biểu diễn gì?

A. X là danh mục không có thứ tự; Y là tên nhóm  
B. X là đại lượng định lượng; Y là chú giải màu  
C. X là thời gian hoặc chuỗi khoảng thời gian; Y là giá trị định lượng  
D. X và Y đều bắt buộc là biến phân loại  

**Đáp án:** C. **Giải thích:** Line chart thường đặt thời gian trên X và giá trị định lượng trên Y để biểu diễn biến động.

### Câu 6

Scatter plot và histogram lề kết hợp cho biết điều gì?

A. Scatter cho quan hệ của hai biến; histogram lề cho phân phối riêng của từng biến  
B. Histogram lề loại bỏ mọi ngoại lệ khỏi scatter  
C. Scatter xác định chắc chắn biến nào gây ra biến kia  
D. Histogram lề thay thế hoàn toàn hai trục của scatter  

**Đáp án:** A. **Giải thích:** Scatter thể hiện cặp quan sát; histogram lề tóm tắt phân phối mỗi biến trên trục tương ứng.

### Câu 7

Vì sao không nên kết luận quan hệ nhân quả chỉ từ một mẫu xu hướng trong scatter plot?

**Đáp án:** Scatter cho thấy hai biến có thể biến đổi cùng nhau, nhưng bản thân mẫu điểm không loại trừ yếu tố khác hoặc chứng minh một biến gây ra biến kia.

## 12. Tóm tắt kiến thức

- Biểu đồ thanh so sánh danh mục; thanh ngang đặt danh mục trên Y và giá trị trên X.
- Thanh chồng thể hiện tổng và thành phần, nhưng các phần giữa khó so sánh trực tiếp.
- Biểu đồ đường thể hiện biến động theo thứ tự hoặc thời gian; biểu đồ vùng tô phần giữa đường và trục X.
- Histogram đếm quan sát trong bins để mô tả phân phối của một biến số.
- Scatter khảo sát quan hệ hai biến; histogram lề bổ sung phân phối riêng trên từng trục.
- Mẫu tương quan không tự chứng minh nhân quả, và lựa chọn bins ảnh hưởng cách nhìn histogram.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Matplotlib: Bar charts, histograms, line plots, stack plots
- Histogram và phân phối dữ liệu
- Scatter plot và tương quan

## 14. Bài học tiếp theo

Tiếp tục với [Box, violin, heatmap, đồ thị, tree map và đa chiều](./03-box-violin-heatmap-do-thi-tree-map-va-da-chieu.md) để học cách thể hiện phân phối, ma trận giá trị, cấu trúc mạng và dữ liệu nhiều chiều.
