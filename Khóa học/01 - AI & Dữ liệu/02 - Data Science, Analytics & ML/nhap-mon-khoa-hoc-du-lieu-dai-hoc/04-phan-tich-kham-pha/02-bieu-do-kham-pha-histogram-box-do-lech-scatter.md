---
id: "nmkhdl--16"
title: "Biểu đồ khám phá: histogram, box, độ lệch, scatter"
description: "Đọc histogram, box plot và scatter plot để nhận ra hình dạng phân bố, ngoại lệ và mối quan hệ giữa các biến."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "phan-tich-kham-pha", "histogram", "scatter-plot"]
objectives:
  - "Giải thích được histogram và box plot cho biết điều gì về phân bố dữ liệu."
  - "Phân biệt độ lệch âm, độ lệch dương và độ nhọn ở mức trực giác."
  - "Đọc scatter plot để nhận ra quan hệ tuyến tính, phi tuyến, độ biến thiên và điểm khác biệt."
  - "Chọn được biểu đồ khám phá phù hợp và nêu giới hạn khi diễn giải."
prerequisites:
  - "EDA và các số đo thống kê mô tả"
assessment: true
---

# Biểu đồ khám phá: histogram, box, độ lệch, scatter

> [!SUMMARY] Tóm tắt nhanh
> Biểu đồ khám phá giúp nhìn thấy hình dạng phân bố, điểm khác biệt và mối liên hệ mà một vài số đo đơn lẻ khó thể hiện. Đọc đúng chúng giúp đặt câu hỏi tốt hơn trước khi phân tích sâu hoặc xây dựng mô hình.

## 1. Tổng quan

Trong EDA, thống kê như trung bình, trung vị và độ phân tán tóm tắt dữ liệu, nhưng chúng không cho thấy đầy đủ cấu trúc bên trong. Hai tập dữ liệu có thể có cùng trung bình mà một tập tập trung thành một nhóm, tập kia gồm hai nhóm cách xa nhau. Bài này nối tiếp [EDA và các số đo thống kê mô tả](./01-eda-va-cac-so-do-thong-ke-mo-ta.md), tập trung vào cách đọc các biểu đồ để khám phá phân bố và quan hệ giữa biến. Đây là bước đặt câu hỏi và phát hiện dấu hiệu; biểu đồ tự nó không chứng minh nguyên nhân hay kết luận dữ liệu sai.

## 2. Mục tiêu học tập

- [ ] Giải thích được histogram và box plot cho biết điều gì về phân bố dữ liệu.
- [ ] Phân biệt độ lệch âm, độ lệch dương và độ nhọn ở mức trực giác.
- [ ] Đọc scatter plot để nhận ra quan hệ tuyến tính, phi tuyến, độ biến thiên và điểm khác biệt.
- [ ] Chọn được biểu đồ khám phá phù hợp và nêu giới hạn khi diễn giải.

## 3. Kiến thức cần chuẩn bị

Bài trước [EDA và các số đo thống kê mô tả](./01-eda-va-cac-so-do-thong-ke-mo-ta.md) giới thiệu trung bình, trung vị, tứ phân vị và độ phân tán. Hãy nhớ trung vị chia dữ liệu đã sắp xếp thành hai nửa; các tứ phân vị mô tả những mốc chia dữ liệu thành bốn phần. Biểu đồ trong bài này biến các ý đó thành hình ảnh để dễ nhận ra mẫu hình.

## 4. Thử đoán trước

1. Một histogram có một đuôi kéo dài về bên phải. Trung bình thường nằm về phía nào so với trung vị?
2. Box plot của hai nhóm có hộp dài khác nhau. Điều đó gợi ý gì?
3. Trên scatter plot, các điểm tạo thành hình sóng. Quan hệ đó có nhất thiết là không có quan hệ không?

## 5. Kiến thức cốt lõi

### 5.1. Histogram: nhìn hình dạng của một biến

**Histogram** (biểu đồ tần suất) chia miền giá trị của một biến số thành các khoảng, rồi vẽ cột biểu thị số lượng hoặc tỷ lệ quan sát trong từng khoảng. Nó tóm tắt phân bố của một biến đơn. Người đọc có thể quan sát nơi dữ liệu tập trung, mức phân tán, tính đối xứng hay lệch, nhiều đỉnh và những vùng thưa có thể chứa điểm bất thường.

Ví dụ minh họa: histogram thời gian giao hàng có thể cho thấy phần lớn đơn nằm trong khoảng ngắn, nhưng một số đơn kéo dài hơn nhiều. Đây là dấu hiệu cần tìm hiểu, chẳng hạn khác biệt tuyến giao hàng hoặc lỗi ghi nhận. Chiều cao cột phụ thuộc cách chọn độ rộng khoảng; khoảng quá rộng che mất chi tiết, quá hẹp làm hình trông nhiễu.

### 5.2. Box plot: tóm tắt vị trí và độ biến thiên

**Box plot** (biểu đồ hộp) biểu diễn trung vị, tứ phân vị thứ nhất và thứ ba bằng hộp; độ dài hộp thể hiện khoảng tứ phân vị $IQR = Q_3 - Q_1$. “Râu” thường kéo đến các giá trị trong giới hạn được quy ước, và các điểm xa hơn có thể được vẽ riêng. Quy tắc cụ thể về râu tùy phần mềm; nhiều cách dùng giới hạn $1.5 \times IQR$ từ hộp. Giá trị nhỏ nhất và lớn nhất của dữ liệu không phải lúc nào cũng chính là đầu râu.

Box plot hữu ích để so sánh vị trí trung tâm và độ biến thiên giữa các nhóm con, cũng như rà soát điểm xa cụm chính. Nó không tự cho biết hình dạng chi tiết bên trong hộp, số đỉnh, hay vì sao một quan sát khác biệt.

### 5.3. Độ lệch và độ nhọn

**Skewness** (độ lệch) mô tả bất đối xứng của phân bố. Phân bố đối xứng có hai phía tương tự nhau quanh vị trí trung tâm. Nếu đuôi dài về bên trái, đó là độ lệch âm; trung bình thường nhỏ hơn trung vị vì các giá trị thấp kéo trung bình xuống. Nếu đuôi dài về bên phải, đó là độ lệch dương; trung bình thường lớn hơn trung vị vì một số giá trị cao kéo trung bình lên. Đây là xu hướng thường gặp, không phải quy luật thay thế việc quan sát dữ liệu.

**Kurtosis** (độ nhọn) là đại lượng mô tả hình dạng, thường được diễn giải liên quan đến độ nhọn hoặc độ dày đuôi khi so sánh với phân bố chuẩn. Tài liệu nhập môn đôi khi tóm tắt rằng độ nhọn càng cao thì đỉnh càng nhọn. Tuy nhiên, định nghĩa và cách chuẩn hóa kurtosis giữa phần mềm có thể khác; không nên chỉ nhìn một con số rồi kết luận về hình dạng hay ngoại lệ. Hãy xem histogram và kiểm tra cách tính.

### 5.4. Scatter plot: mỗi điểm là một cặp quan sát

**Scatter plot** (biểu đồ phân tán) đặt một biến trên trục $x$, biến kia trên trục $y$; mỗi điểm tương ứng một quan sát. Biểu đồ giúp xem hai biến có liên hệ hay không, quan hệ tuyến tính hay phi tuyến, độ biến thiên của $Y$ có đổi theo $X$ không, và có điểm nào nằm xa nhóm chính không.

Các điểm không có hình dạng hay xu hướng rõ ràng gợi ý chưa thấy mối liên hệ trong biểu đồ. Dải điểm gần đường thẳng cho thấy quan hệ tuyến tính rõ. Các điểm tạo dạng sóng gợi ý quan hệ phi tuyến, chẳng hạn dạng sin. Nếu dải điểm rộng dần hoặc hẹp dần theo $X$, độ biến thiên của $Y$ thay đổi theo $X$. Điểm cách xa nhóm chính đáng được kiểm tra, nhưng chưa thể mặc định là lỗi hoặc ngoại lệ thống kê.

### 5.5. Biểu đồ bổ trợ trong khám phá

| Biểu đồ | Dữ liệu hoặc mục tiêu | Điều có thể quan sát | Giới hạn cần nhớ |
|---|---|---|---|
| Run sequence plot (biểu đồ theo thứ tự) | Quan sát theo chuỗi thời gian hoặc thứ tự ghi nhận | Dịch chuyển vị trí, thay đổi phương sai, điểm bất thường | Thứ tự phải có ý nghĩa; xáo trộn thứ tự sẽ phá mất mẫu hình |
| Bar chart (biểu đồ cột) | So sánh nhóm hoặc giá trị biến rời rạc | Khác biệt giữa các nhóm | Không dùng cột liền nhau như histogram nếu danh mục không phải khoảng số liên tục |
| Scatterplot matrix (ma trận biểu đồ phân tán) | Nhiều biến số | Quan hệ của từng cặp biến trong một lưới | Số cặp tăng nhanh; biểu đồ đông khi nhiều biến |
| Contour plot (biểu đồ đường đồng mức) | Giá trị $Z$ biến đổi theo $X$ và $Y$ | Đường đồng mức nối những vị trí có cùng giá trị $Z$ | Cần diễn giải theo thang mức và cách nội suy |

**Clustering methods in exploratory analysis** (phương pháp phân cụm trong phân tích khám phá) chia dữ liệu thành các nhóm nhỏ hơn để hiểu cấu trúc quan sát, làm rõ nhóm điểm có đặc trưng gần nhau và nhận ra điểm khác biệt so với các cụm. Phân cụm là cách khám phá cấu trúc, không đảm bảo các nhóm tự nhiên hoặc có ý nghĩa thực tế; Bài học tiếp theo sẽ đi sâu hơn vào gom cụm và giảm chiều.

```mermaid
flowchart LR
    A["Một biến số"] --> B["Histogram và box plot"]
    C["Hai biến số"] --> D["Scatter plot"]
    E["Theo thứ tự"] --> F["Run sequence plot"]
    G["Nhiều cặp biến"] --> H["Scatterplot matrix"]
    I["Ba đại lượng X Y Z"] --> J["Contour plot"]
```

## 6. Giải thích chi tiết

### Chọn biểu đồ theo câu hỏi

Nếu muốn biết một biến phân bố ra sao, bắt đầu bằng histogram và box plot. Histogram cho hình dạng phong phú hơn; box plot gọn để so sánh các nhóm. Nếu muốn xem quan hệ giữa hai biến số, dùng scatter plot. Nếu điểm có thứ tự thời gian, run sequence plot có thể giúp phát hiện dịch chuyển vị trí hoặc phương sai. Bar chart phù hợp khi so sánh nhóm, còn ma trận scatter hữu ích khi cần rà nhiều cặp biến.

Scatter plot cho thấy cấu trúc hai biến nhưng không xác lập quan hệ nhân quả. Một xu hướng có thể bị ảnh hưởng bởi biến thứ ba, cách lấy mẫu hoặc cách đo. Tương tự, hai nhóm tách nhau trong biểu đồ không có nghĩa chắc chắn có hai nhóm tự nhiên; cần xem cách hình thành dữ liệu và mục tiêu phân tích.

> [!TIP] So sánh có chủ đích
> Khi so sánh box plot giữa các nhóm, đặt chúng trên cùng thang đo và ghi rõ đơn vị. Đọc trung vị cùng độ dài hộp; đừng chỉ dựa vào một điểm lẻ.

> [!WARNING] Điểm xa chưa chắc lỗi
> Điểm nằm xa nhóm chính trên scatter plot hoặc ngoài râu box plot là quan sát cần kiểm tra. Đối chiếu dữ liệu gốc, quy trình thu thập và ngữ cảnh trước khi loại bỏ.

> [!NOTE] Độ nhạy của biểu đồ
> Histogram phụ thuộc độ rộng và điểm bắt đầu của các khoảng. Box plot phụ thuộc quy ước vẽ râu. Khi kết luận quan trọng, thử cách thiết lập hợp lý khác và kiểm tra xem nhận xét có bền vững không.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích có dữ liệu thời gian hoàn tất đơn hàng và khoảng cách giao hàng của từng đơn. Họ muốn hiểu phân bố thời gian, xem khoảng cách có liên quan đến thời gian hay không, và rà những đơn khác thường.

1. **Xem histogram thời gian.** Nhóm đặt thời gian trên trục ngang và đếm số đơn trong các khoảng. Nếu thấy đuôi kéo dài về bên phải, họ ghi nhận phân bố lệch phải và xem trung bình có thể bị các thời gian dài kéo lên. Lý do: histogram thể hiện cả đám đông lẫn phần đuôi, thay vì chỉ một giá trị trung bình.
2. **Đối chiếu box plot.** Họ xem trung vị, hộp và các điểm nằm ngoài râu. Nếu chia nhóm theo khu vực, các hộp đặt cùng thang cho phép so sánh vị trí và độ biến thiên. Điểm ngoài râu được giữ lại để kiểm tra, chưa xóa vội.
3. **Vẽ scatter plot.** Khoảng cách đặt trên trục $x$, thời gian đặt trên trục $y$. Dải điểm nghiêng lên gợi ý quan hệ tăng; dải cong gợi ý phi tuyến. Nếu độ rộng dải thời gian tăng theo khoảng cách, độ biến thiên có thể phụ thuộc vào khoảng cách.
4. **Kiểm tra từng điểm khác biệt.** Nhóm đối chiếu mã đơn, đơn vị đo và quy trình nhập liệu. Một điểm xa có thể do lỗi ghi nhận, nhưng cũng có thể là chuyến giao hàng thực sự đặc biệt.

Kết luận phù hợp ở giai đoạn này là mô tả những mẫu hình nhìn thấy và nêu câu hỏi cần kiểm tra tiếp. Không thể từ các biểu đồ này kết luận khoảng cách gây ra thời gian dài hơn.

## 8. Thực hành

Giả sử một cửa hàng ghi nhận số phút xử lý đơn và số món trong đơn. Hãy phác thảo cách khám phá dữ liệu trước khi xây dựng mô hình.

- [ ] Chọn biểu đồ để xem phân bố số phút xử lý và nêu hai điều cần quan sát.
- [ ] Nêu cách box plot có thể giúp so sánh các nhóm đơn khác nhau.
- [ ] Chọn trục cho scatter plot và mô tả dấu hiệu của quan hệ tuyến tính, phi tuyến, hoặc độ biến thiên thay đổi.
- [ ] Giải thích cách kiểm tra một điểm nằm xa nhóm chính.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể bắt đầu bằng histogram số phút để xem nơi dữ liệu tập trung, mức phân tán và độ lệch; dùng box plot để so sánh trung vị, IQR và các điểm ngoài râu giữa nhóm đơn ít món và nhiều món. Đặt số món trên trục $x$, số phút trên trục $y$ của scatter plot. Dải gần đường thẳng gợi ý liên hệ tuyến tính, dải cong gợi ý phi tuyến, còn dải rộng dần gợi ý phương sai thay đổi. Với điểm xa, kiểm tra bản ghi và hoàn cảnh xử lý trước khi quyết định đó là lỗi hay quan sát hợp lệ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm histogram với bar chart** — Histogram gom biến số liên tục vào khoảng và các cột thường liền nhau; bar chart so sánh danh mục hoặc nhóm.
- **Nhầm đầu râu với giá trị nhỏ nhất, lớn nhất** — Râu có thể dừng theo quy tắc khoảng IQR; xem mô tả phần mềm trước khi diễn giải.
- **Nhầm tương quan với quan hệ nhân quả** — Scatter plot cho thấy mẫu hình đồng biến, không tự chỉ ra nguyên nhân.
- **Nhầm điểm xa với lỗi dữ liệu** — Điểm lạ cần điều tra; chỉ loại khi có lý do và ghi rõ quyết định.

## 10. Giải thích bằng lời của bạn

Hãy viết vào ghi chú cá nhân bằng lời của bạn:

1. Histogram khác box plot ở loại thông tin hình dạng nào?
2. Vì sao đuôi phải dài thường đi kèm trung bình lớn hơn trung vị?
3. Scatter plot có thể cho biết điều gì về quan hệ phi tuyến và độ biến thiên?
4. Bạn sẽ kiểm tra gì trước khi loại một điểm nằm xa nhóm chính?

## 11. Câu hỏi ôn tập

### Câu 1

Histogram chủ yếu dùng để khám phá điều gì?

A. Phân bố của một biến số qua các khoảng giá trị  
B. Trình tự thời gian của nhiều sự kiện  
C. Tên và số lượng cột trong một bảng  
D. Nguyên nhân trực tiếp làm thay đổi kết quả  

**Đáp án:** A. **Giải thích:** Histogram biểu diễn phân bố đơn biến theo các khoảng; nó không tự xác định thứ tự, nguyên nhân hay cấu trúc bảng.

### Câu 2

Một phân bố có đuôi dài về bên phải. Nhận định nào thường phù hợp?

A. Trung bình luôn bằng trung vị  
B. Trung bình thường lớn hơn trung vị  
C. Trung vị luôn lớn hơn mọi quan sát  
D. Phân bố chắc chắn không có ngoại lệ  

**Đáp án:** B. **Giải thích:** Các giá trị cao ở đuôi phải thường kéo trung bình lên trên trung vị; đây là xu hướng, không phải khẳng định tuyệt đối.

### Câu 3

Box plot thường giúp so sánh điều gì giữa các nhóm? (chọn nhiều)

A. Vị trí trung tâm qua trung vị  
B. Quan hệ nhân quả giữa hai biến  
C. Độ biến thiên qua độ dài hộp  
D. Mẫu hình thời gian theo thứ tự ghi nhận  

**Đáp án:** A, C. **Giải thích:** Trung vị và khoảng tứ phân vị hỗ trợ so sánh vị trí và độ biến thiên; box plot không xác lập nhân quả hay trình tự thời gian.

### Câu 4

Đúng hay sai: Mỗi điểm trên scatter plot biểu diễn một quan sát gồm giá trị của hai biến đặt trên hai trục.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi điểm tương ứng một cặp giá trị quan sát được của hai biến.

### Câu 5

Các điểm trên scatter plot tạo thành dạng sóng rõ. Cách diễn giải nào hợp lý nhất?

A. Hai biến chắc chắn độc lập  
B. Mối quan hệ có thể là phi tuyến  
C. Một biến chắc chắn gây ra biến kia  
D. Dữ liệu nhất thiết được ghi theo thời gian  

**Đáp án:** B. **Giải thích:** Dạng sóng gợi ý quan hệ phi tuyến; nó không chứng minh độc lập, nhân quả hay thứ tự thời gian.

### Câu 6

Run sequence plot có ích nhất khi muốn rà soát điều gì?

A. Dịch chuyển vị trí hoặc phương sai theo thứ tự quan sát  
B. So sánh tỷ lệ của các nhóm danh mục  
C. Tính quan hệ của mọi cặp biến số  
D. Đọc các mức $Z$ trên lưới $X$ và $Y$  

**Đáp án:** A. **Giải thích:** Biểu đồ theo thứ tự giúp thấy dịch chuyển vị trí, độ biến thiên và quan sát khác thường qua thời gian hoặc trình tự.

### Câu 7

Contour line trong contour plot biểu diễn gì?

A. Các quan sát có cùng thứ tự nhập  
B. Các nhóm có cùng số lượng phần tử  
C. Các vị trí có cùng mức giá trị  
D. Các biến có cùng đơn vị đo  

**Đáp án:** C. **Giải thích:** Đường đồng mức nối các vị trí có cùng giá trị của đại lượng $Z$ trên không gian xác định bởi $X$ và $Y$.

### Câu 8

Giả sử một điểm nằm xa nhóm điểm chính trong scatter plot. Bạn sẽ làm gì trước khi quyết định loại điểm đó?

**Đáp án:** Đối chiếu quan sát với dữ liệu gốc và quy trình thu thập, rồi kiểm tra xem điểm đó là lỗi ghi nhận hay một trường hợp hợp lệ có bối cảnh đặc biệt. Vị trí xa nhóm chính là dấu hiệu cần điều tra, không tự nó chứng minh dữ liệu sai.

## 12. Tóm tắt kiến thức

- Histogram cho thấy phân bố, độ tập trung, độ phân tán và độ lệch của một biến.
- Box plot tóm tắt trung vị, tứ phân vị, độ biến thiên và điểm nằm ngoài râu theo quy ước.
- Đuôi trái dài thường gắn với độ lệch âm; đuôi phải dài thường gắn với độ lệch dương.
- Scatter plot giúp quan sát quan hệ tuyến tính, phi tuyến, thay đổi độ biến thiên và điểm xa nhóm chính.
- Run sequence, bar, scatterplot matrix và contour plot trả lời những câu hỏi khám phá khác nhau.
- Biểu đồ gợi ý mẫu hình để kiểm tra, không tự chứng minh nhân quả hoặc lỗi dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Exploratory Data Analysis
- Histogram, Box Plot, Skewness và Kurtosis
- Scatter Plot và Contour Plot
- Clustering trong phân tích khám phá

## 14. Bài học tiếp theo

Tiếp tục với [Gom cụm và giảm chiều dữ liệu](./03-gom-cum-va-giam-chieu-du-lieu.md) để tìm hiểu cách nhận diện cấu trúc nhóm và biểu diễn dữ liệu nhiều chiều.
