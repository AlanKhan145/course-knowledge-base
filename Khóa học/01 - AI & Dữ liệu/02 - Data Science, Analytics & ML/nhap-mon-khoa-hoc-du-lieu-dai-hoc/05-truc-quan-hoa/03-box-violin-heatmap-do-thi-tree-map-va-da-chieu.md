---
id: "nmkhdl--21"
title: "Box, violin, heatmap, đồ thị, tree map và đa chiều"
description: "Chọn và đọc các biểu đồ phân phối, quan hệ, phân cấp và dữ liệu nhiều chiều để phát hiện mẫu phù hợp với câu hỏi phân tích."
order: 3
duration: 28
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "truc-quan-hoa", "phan-phoi-du-lieu", "do-thi"]
objectives:
  - "Giải thích cách box plot và violin plot biểu diễn phân phối và ngoại lệ."
  - "So sánh heatmap, đồ thị mạng, tree map và tọa độ song song theo mục đích sử dụng."
  - "Diễn giải degree, in-degree, out-degree và cấu trúc cây, phân cấp."
  - "Vận dụng lựa chọn biểu đồ để khám phá quan hệ và mẫu trong dữ liệu nhiều biến."
prerequisites:
  - "Biểu đồ thanh, đường, vùng, histogram và scatter"
assessment: true
---

# Box, violin, heatmap, đồ thị, tree map và đa chiều
> [!SUMMARY] Tóm tắt nhanh
> Bài này mở rộng bộ công cụ trực quan từ phân phối một biến đến quan hệ, cấu trúc phân cấp và nhiều biến. Chọn đúng cách biểu diễn giúp ta nhìn ra mẫu mà bảng số khó thể hiện, đồng thời tránh kết luận quá mức từ màu sắc hay hình dạng.

## 1. Tổng quan
Ở bài trước, ta đã xem biểu đồ thanh, đường, vùng, histogram và scatter để so sánh, theo dõi và quan sát quan hệ. Bài này bổ sung các biểu đồ hữu ích khi cần so sánh phân phối, xem nhiều biến cùng lúc hoặc biểu diễn quan hệ dạng mạng. Mỗi hình thức làm nổi bật một cấu trúc khác nhau: độ rộng của phân phối, màu của ô, diện tích của vùng hay đường nối giữa các trục. Vì vậy, hãy bắt đầu từ câu hỏi phân tích và đặc điểm dữ liệu thay vì chọn biểu đồ chỉ vì hình thức bắt mắt.

## 2. Mục tiêu học tập
- [ ] Giải thích cách box plot và violin plot biểu diễn phân phối và ngoại lệ.
- [ ] So sánh heatmap, đồ thị mạng, tree map và tọa độ song song theo mục đích sử dụng.
- [ ] Diễn giải degree, in-degree, out-degree và cấu trúc cây, phân cấp.
- [ ] Vận dụng lựa chọn biểu đồ để khám phá quan hệ và mẫu trong dữ liệu nhiều biến.

## 3. Kiến thức cần chuẩn bị
Nên nhớ [Biểu đồ thanh, đường, vùng, histogram và scatter](./02-bieu-do-thanh-duong-vung-histogram-va-scatter.md). Hai khái niệm cần giữ trong đầu: phân vị chia dữ liệu đã sắp xếp thành các phần theo thứ hạng; biến là một thuộc tính được đo cho từng quan sát. Box plot dùng các phân vị để tóm tắt phân phối, còn các biểu đồ đa chiều thường dùng nhiều biến làm nhiều trục hoặc mã hóa bằng màu.

## 4. Thử đoán trước
1. Nếu hai nhóm có cùng trung vị nhưng một nhóm biến động lớn hơn, biểu đồ nào có thể giúp so sánh nhanh?
2. Trong mạng theo dõi một chiều, một nút có nhiều cạnh đi vào thường có nghĩa gì?
3. Khi có nhiều danh mục phân cấp mà diện tích màn hình hạn chế, cách biểu diễn nào phù hợp?

## 5. Kiến thức cốt lõi

### 5.1. Box plot: tóm tắt phân phối
**Box plot** (biểu đồ hộp và râu) thể hiện phân phối qua các phần tư. Hộp thường kéo từ phân vị thứ nhất $Q_1$ (mốc 25%) đến phân vị thứ ba $Q_3$ (mốc 75%); đường trong hộp là trung vị. Râu cho biết phạm vi các giá trị theo quy ước của biểu đồ, còn các điểm nằm xa râu có thể được đánh dấu là ngoại lệ. Một số cách triển khai còn hiển thị trung bình, nhưng trung bình không phải lúc nào cũng là đường giữa hộp.

Độ dài hộp phản ánh độ phân tán của nửa giữa dữ liệu. Hộp hoặc râu lệch nhau có thể gợi ý phân phối không đối xứng. Box plot giúp so sánh tính đối xứng, độ chặt chẽ, độ lệch và phát hiện vị trí các giá trị nghi là ngoại lệ. Nó không cho biết mọi giá trị cụ thể hay hình dạng chi tiết của mật độ.

### 5.2. Violin plot: thêm hình dạng phân phối
**Violin plot** (biểu đồ violin) kết hợp box plot với **kernel density plot** (đồ thị mật độ hạt nhân), tức một ước lượng trơn về mật độ dữ liệu. Phần thân rộng hơn biểu thị vùng có mật độ quan sát cao hơn; phần mỏng biểu thị mật độ thấp hơn. Hình có thể cho thấy phân phối cân đối hoặc lệch, thậm chí nhiều vùng tập trung mà hộp đơn giản khó bộc lộ.

Violin plot biểu diễn mật độ ước lượng, không phải xác suất chính xác của từng giá trị riêng lẻ. Hình dạng phụ thuộc cách làm trơn và cỡ mẫu, nên hãy đọc kèm số quan sát hoặc box plot nếu điều đó quan trọng.

### 5.3. Regression plot: đường xu hướng giữa hai biến
**Regression plot** (biểu đồ hồi quy) đặt các quan sát của hai biến và thêm đường hồi quy để biểu diễn xu hướng, thường là quan hệ tuyến tính. Ví dụ minh họa: trong dữ liệu hóa đơn nhà hàng, có thể đặt tổng hóa đơn và tiền tip lên hai trục để xem hóa đơn lớn hơn có đi cùng mức tip cao hơn không. Các thuộc tính như giới tính, độ tuổi hoặc tình trạng hút thuốc có thể dùng để phân nhóm hay làm biến giải thích trong phân tích, nhưng đường hồi quy hai biến không tự chứng minh quan hệ nhân quả.

Trong Seaborn, `lmplot()` tạo biểu đồ hồi quy theo kiểu giao diện cấp cao, có thể phân nhóm theo biến phân loại. Đường khớp là mô hình tóm tắt; luôn nhìn các điểm dữ liệu và xem liệu quan hệ có thực sự gần tuyến tính hay không.

### 5.4. Heatmap: thay số bằng màu
**Heatmap** (bản đồ nhiệt) mã hóa số liệu bằng màu để tóm tắt thông tin trực quan. Thông thường, hàng và cột đại diện cho hai biến hoặc hai nhóm; giá trị trong mỗi ô mô tả quan hệ hay số đo ứng với cặp hàng-cột. Heatmap đặc biệt hữu ích để kiểm tra dữ liệu đa biến theo dạng ma trận, chẳng hạn bảng tương quan hoặc số lượng theo hai danh mục.

| Biểu đồ | Mã hóa chính | Câu hỏi phù hợp |
|---|---|---|
| Box plot | Vị trí và độ dài hộp, râu | Các nhóm khác nhau về trung vị và độ phân tán ra sao? |
| Violin plot | Độ rộng theo mật độ | Phân phối có một hay nhiều vùng tập trung? |
| Heatmap | Màu của ô | Mẫu nào nổi bật trong bảng hai chiều? |
| Tree map | Diện tích và màu vùng | Danh mục phân cấp nào chiếm tỷ trọng lớn? |
| Tọa độ song song | Đường nối qua các trục | Các quan sát khác nhau theo nhiều biến thế nào? |

### 5.5. Đồ thị mạng và cấu trúc phân cấp
**Graph visualization** (trực quan hóa đồ thị) biểu diễn dữ liệu trừu tượng, phi định lượng bằng nút và cạnh. Nút có thể là cá nhân, cạnh là quan hệ hoặc liên lạc trong mạng lưới liên hệ. Đồ thị cũng có thể mô tả cấu trúc phân cấp của các mô-đun. Vị trí nút trên hình thường được bố trí để dễ đọc; khoảng cách hình học không mặc nhiên là đại lượng có ý nghĩa.

Đồ thị có thể có hướng hoặc không hướng, tuần hoàn hoặc không tuần hoàn. **Directed graph** (đồ thị có hướng) có cạnh chỉ chiều, ví dụ A theo dõi B. **Node degree** (bậc nút) là số cạnh liên quan đến một nút. Trong đồ thị có hướng, **in-degree** là số cạnh đi vào, **out-degree** là số cạnh đi ra.

Một **tree** (cây) là cấu trúc liên thông không có chu trình; với $N$ nút, cây có $N-1$ cạnh. Một nút cha có thể có nhiều nút con. **Hierarchy** (cấu trúc phân cấp) thường được biểu diễn bằng đồ thị có hướng không chu trình và có **root node** (nút gốc). Trong mạng xã hội, có thể gặp nhiều nút bậc thấp và một số ít nút bậc cao; dạng phân bố kiểu power-law thường gắn với mạng scale-free. Đây là mô tả mẫu có thể quan sát, không phải quy luật áp dụng cho mọi mạng.

Một số công cụ như Roassal được ghi nhận là công cụ trực quan hóa linh hoạt, viết bằng Smalltalk và tích hợp với Pharo/Moose; tài liệu khóa học nêu nơi cài đặt là Moose Technology. Matplotlib không có hỗ trợ trực tiếp, tích hợp sẵn cho kiểu trực quan đồ thị mạng chuyên biệt này; có thể dùng thư viện hoặc công cụ đồ thị khác.

### 5.6. Tree map: diện tích cho dữ liệu phân cấp
**Tree map** (biểu đồ cây chữ nhật) biến số lượng thành diện tích các vùng lồng nhau hoặc kề nhau theo cấu trúc cây. Màu sắc phân biệt vùng; độ đậm nhạt có thể thể hiện cấp phân cấp hoặc một đại lượng bổ sung nếu chú giải nói rõ. Tree map tiết kiệm không gian, cho phép nhìn nhiều mục cùng lúc và dễ phát hiện mục đặc biệt nhờ kích thước, màu sắc.

Nó thích hợp khi không gian hạn chế nhưng có nhiều danh mục phân cấp. Tuy nhiên, người đọc thường khó so sánh chính xác hai diện tích gần nhau; nên thêm nhãn hoặc giá trị khi cần đọc con số.

### 5.7. Trực quan hóa đa chiều bằng tọa độ song song
**Parallel coordinates** (tọa độ song song) dùng cho dữ liệu nhiều chiều, tức có hơn ba biến. Mỗi biến có một trục thẳng đứng riêng, đặt song song; mỗi quan sát là một **polyline** (đường gấp khúc) nối các giá trị của nó trên các trục. Đỉnh của đường trên trục thứ $i$ tương ứng giá trị thuộc tính thứ $i$.

Biểu đồ này giúp so sánh đặc điểm của các quan sát riêng lẻ qua nhiều biến và xem biến thể giữa các trục liền kề. Màu có thể đại diện cho nhóm cá nhân hoặc làm nổi bật một nhóm. Thứ tự trục ảnh hưởng mẫu nhìn thấy; đổi thứ tự có thể giúp phát hiện quan hệ khác. Mỗi trục có thang đo riêng, nên cần chuẩn hóa hoặc ghi rõ cách đặt thang đo trước khi so sánh độ dốc giữa các trục.

```mermaid
flowchart LR
A["Câu hỏi phân tích"] --> B["Phân phối một biến"]
A --> C["Bảng hai biến"]
A --> D["Quan hệ mạng"]
A --> E["Nhiều biến liên tục"]
B --> F["Box hoặc violin"]
C --> G["Heatmap"]
D --> H["Đồ thị nút và cạnh"]
E --> I["Tọa độ song song"]
```

## 6. Giải thích chi tiết
Các biểu đồ trên có thể cùng dùng cho một bộ dữ liệu, nhưng trả lời những câu hỏi khác nhau. Box plot nén dữ liệu thành vài mốc phân vị, nhờ vậy so sánh nhiều nhóm gọn. Violin plot cho thêm hình dạng mật độ, nhưng hình dạng trơn có thể khiến người đọc tưởng dữ liệu dày hơn thực tế khi mẫu ít. Nếu cần thấy từng quan sát, cân nhắc chấm dữ liệu hoặc nêu kích thước mẫu bên cạnh.

> [!TIP] Chọn theo câu hỏi
> Muốn so sánh trung vị và độ phân tán, bắt đầu bằng box plot. Muốn xem hình dạng phân phối, thử violin plot. Muốn đọc mẫu của một ma trận, dùng heatmap; muốn diễn tả liên kết, dùng đồ thị nút-cạnh.

Heatmap cần chú giải màu rõ, nhất là khi màu biểu diễn tương quan hay mức độ. Dải màu và điểm giữa có thể làm thay đổi cảm nhận về độ lớn; màu tương tự nhau cũng khó phân biệt với một số người đọc. Đừng suy ra quan hệ nhân quả chỉ vì hai biến có màu tương đồng.

> [!WARNING] Đọc đúng mã hóa
> Trong tree map, diện tích thường mã hóa số lượng hoặc giá trị; màu có thể mã hóa nhóm hay đại lượng khác. Không giả định màu đậm luôn có nghĩa là lớn hơn nếu chú giải không nói vậy.

Trong đồ thị mạng, một nút bậc cao có nhiều liên kết, nhưng ý nghĩa phụ thuộc định nghĩa cạnh. Với cạnh có hướng, in-degree và out-degree trả lời hai câu hỏi khác nhau. Trong tọa độ song song, nhiều đường chồng lấp có thể che nhau; tô màu theo nhóm và giới hạn số quan sát hiển thị có thể hỗ trợ khám phá, nhưng phải giữ cách lọc minh bạch.

Regression plot giúp nhìn xu hướng giữa hai biến định lượng. Ngoại lệ, cụm con hoặc quan hệ cong có thể khiến một đường thẳng gây hiểu lầm. Hãy đối chiếu scatter, kiểm tra phạm vi dữ liệu và không diễn giải đường hồi quy như bằng chứng nhân quả.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích dữ liệu nhà hàng gồm tổng tiền hóa đơn, tiền tip, quy mô nhóm ăn và một số thuộc tính cá nhân như giới tính, độ tuổi, hút thuốc. Họ muốn vừa xem phân phối, vừa tìm xu hướng và so sánh các quan sát.

1. Để so sánh phân phối tiền tip giữa các nhóm, dùng box plot. Hộp cho thấy trung vị và độ trải của nửa giữa; các điểm xa râu đáng xem lại như giá trị nghi ngoại lệ, chưa nên tự động xóa.
2. Nếu muốn biết trong mỗi nhóm tiền tip tập trung quanh một vùng hay có nhiều vùng, dùng violin plot. So sánh độ rộng ở cùng vị trí giá trị; vùng rộng biểu thị mật độ ước lượng cao.
3. Để xem hóa đơn và tiền tip có xu hướng cùng tăng không, vẽ scatter kèm regression plot. `lmplot()` của Seaborn có thể thêm đường hồi quy; thuộc tính phân loại có thể dùng chia facet hoặc tô nhóm. Đường xu hướng chỉ mô tả liên hệ trong dữ liệu quan sát.
4. Để rà soát mối liên hệ giữa nhiều biến dạng ma trận, dùng heatmap với chú giải màu và tên biến. Nó tóm tắt mẫu nhưng không thay thế kiểm tra từng điểm dữ liệu.
5. Nếu các biến số khác nhau cùng mô tả từng hóa đơn, parallel coordinates có thể nối một quan sát qua các trục. Chuẩn hóa thang đo để các biến không lấn át nhau và thử đổi thứ tự trục.

Lý do dùng nhiều hình là mỗi hình làm rõ một khía cạnh, không có biểu đồ đơn lẻ nào trả lời trọn mọi câu hỏi.

## 8. Thực hành
Một nhóm muốn khám phá dữ liệu gồm các quan sát cá nhân, mỗi quan sát có bốn thuộc tính số, nhãn nhóm, và quan hệ theo dõi một chiều giữa các cá nhân. Họ cũng có số lượng thành viên theo các nhóm lồng nhau. Hãy chọn biểu đồ và nêu cách đọc.

- [ ] Chọn biểu đồ để so sánh phân phối một thuộc tính số giữa các nhóm.
- [ ] Nêu khi nào violin bổ sung thông tin mà box plot không cho thấy.
- [ ] Chọn cách biểu diễn bốn thuộc tính số trên từng quan sát.
- [ ] Phân biệt in-degree và out-degree của một cá nhân.
- [ ] Chọn cách trình bày số lượng trong các nhóm lồng nhau, và nói rõ màu biểu diễn gì.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Dùng box plot để so sánh trung vị, khoảng tứ phân vị và dấu hiệu ngoại lệ; violin plot hữu ích khi cần xem hình dạng mật độ hoặc các vùng tập trung.
- Dùng tọa độ song song: mỗi trục là một thuộc tính, mỗi đường là một quan sát. Chuẩn hóa hoặc giải thích thang đo và dùng màu theo nhãn nhóm nếu cần.
- In-degree là số người có cạnh theo dõi đi vào cá nhân đó; out-degree là số cạnh theo dõi đi ra từ cá nhân đó.
- Dùng tree map cho số lượng theo nhóm lồng nhau; diện tích biểu diễn số lượng. Chọn ý nghĩa màu, ghi chú giải và giữ nhất quán.

</details>

## 9. Những lỗi thường gặp
- **Nhầm box plot với biểu đồ hiển thị mọi quan sát** — hộp tóm tắt phân vị; điểm ngoại lệ có thể được vẽ riêng, nhưng phần lớn giá trị không hiện riêng lẻ.
- **Nhầm độ rộng violin với xác suất chính xác tại một giá trị** — đó là mật độ ước lượng, chịu ảnh hưởng của cách làm trơn.
- **Nhầm in-degree với out-degree** — đếm cạnh đi vào khác với cạnh đi ra trong đồ thị có hướng.
- **Nhầm màu tree map với diện tích** — diện tích và màu có thể mã hóa hai đại lượng khác nhau; đọc chú giải trước.

## 10. Giải thích bằng lời của bạn
1. Box plot cho biết những mốc nào của phân phối, và điều gì có thể bị ẩn đi?
2. Violin plot bổ sung gì so với hộp, và vì sao hình dạng của nó cần được diễn giải thận trọng?
3. Khi nào nên dùng heatmap, graph visualization hoặc tree map?
4. Tọa độ song song mã hóa một quan sát qua nhiều biến như thế nào, và vì sao thứ tự trục quan trọng?

## 11. Câu hỏi ôn tập

### Câu 1

Box plot thường giúp so sánh trực tiếp điều gì giữa nhiều nhóm?

A. Trung vị, độ phân tán và dấu hiệu ngoại lệ  
B. Đường đi ngắn nhất giữa mọi nút trong mạng  
C. Xác suất chính xác của từng giá trị riêng lẻ  
D. Diện tích chính xác của các nhóm phân cấp  

**Đáp án:** A. **Giải thích:** Hộp và râu tóm tắt phân vị, độ trải và có thể đánh dấu ngoại lệ; các lựa chọn khác thuộc câu hỏi hoặc biểu đồ khác.

### Câu 2

Trong violin plot, phần thân rộng hơn thường biểu thị điều gì?

A. Giá trị trung bình chắc chắn cao hơn  
B. Mật độ ước lượng của dữ liệu cao hơn ở vùng đó  
C. Có nhiều ngoại lệ hơn ở mọi trường hợp  
D. Khoảng tứ phân vị luôn lớn hơn  

**Đáp án:** B. **Giải thích:** Chiều rộng biểu thị mật độ ước lượng; nó không tự xác định trung bình, ngoại lệ hay khoảng tứ phân vị.

### Câu 3

Trong đồ thị có hướng, in-degree của một nút là gì?

A. Tổng số nút trong toàn mạng  
B. Số chu trình bắt đầu từ nút đó  
C. Số cạnh đi vào nút đó  
D. Số cạnh đi ra khỏi nút đó  

**Đáp án:** C. **Giải thích:** In-degree đếm cạnh đi vào; cạnh đi ra được đếm bởi out-degree.

### Câu 4

Heatmap thường phù hợp nhất với tình huống nào?

A. Cần thể hiện một quan sát nối qua nhiều trục số  
B. Cần vẽ liên kết giữa các cá nhân như mạng lưới  
C. Cần xem cấu trúc cây bằng các hình chữ nhật lồng nhau  
D. Cần tóm tắt giá trị trong ma trận bằng màu sắc  

**Đáp án:** D. **Giải thích:** Heatmap mã hóa giá trị của các ô trong bảng hai chiều bằng màu.

### Câu 5

Chọn tất cả phát biểu đúng về tọa độ song song. (chọn nhiều)

A. Mỗi trục biểu diễn một biến  
B. Mỗi quan sát có thể là một đường gấp khúc nối các trục  
C. Đổi thứ tự trục có thể làm lộ mẫu khác  
D. Mọi trục bắt buộc dùng cùng một thang đo tự nhiên  

**Đáp án:** A, B, C. **Giải thích:** Các trục lần lượt biểu diễn biến và các đường nối giá trị của một quan sát; đổi thứ tự trục ảnh hưởng mẫu. Mỗi trục có thể có thang riêng, cần giải thích hoặc chuẩn hóa.

### Câu 6

Đúng hay sai: Một cây liên thông có $N$ nút thì có $N-1$ cạnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cây là cấu trúc liên thông không chu trình và có đúng một cạnh ít hơn số nút.

### Câu 7

Giả sử một mạng theo dõi có hướng cho thấy một cá nhân có nhiều cạnh đi vào. Điều đó cho phép kết luận trực tiếp điều gì?

A. Cá nhân đó chắc chắn tạo ra nhiều bài đăng nhất  
B. Cá nhân đó có nhiều tài khoản theo dõi đi vào theo định nghĩa cạnh  
C. Cá nhân đó có nhiều cạnh đi ra nhất trong mạng  
D. Cá nhân đó là nút gốc của mọi cấu trúc phân cấp  

**Đáp án:** B. **Giải thích:** Nhiều cạnh đi vào tương ứng in-degree cao; chưa thể kết luận về hoạt động khác hoặc vai trò nút gốc.

### Câu 8

Vì sao tree map hữu ích khi có nhiều danh mục phân cấp nhưng không gian hiển thị hạn chế?

**Đáp án:** Tree map dùng diện tích để mã hóa số lượng trong cấu trúc cây và màu để phân biệt vùng, nên có thể hiển thị nhiều mục trong một không gian gọn. Người đọc vẫn cần chú giải để hiểu đúng ý nghĩa màu.

## 12. Tóm tắt kiến thức
- Box plot dùng phân vị để tóm tắt phân phối, so sánh độ phân tán và nhận diện dấu hiệu ngoại lệ; violin thêm hình dạng mật độ ước lượng.
- Regression plot biểu diễn xu hướng giữa hai biến, nhưng không chứng minh quan hệ nhân quả.
- Heatmap dùng màu để tóm tắt ma trận; đồ thị mạng dùng nút và cạnh để biểu diễn liên hệ.
- Cây có $N-1$ cạnh; đồ thị có hướng phân biệt in-degree và out-degree.
- Tree map mã hóa số lượng bằng diện tích trong cấu trúc phân cấp; tọa độ song song nối giá trị của mỗi quan sát qua nhiều trục biến.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Box plot, kernel density estimation, regression plot, graph theory, treemap, parallel coordinates.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Trực quan hóa dữ liệu](./04-on-tap-truc-quan-hoa-du-lieu.md) để luyện chọn biểu đồ theo câu hỏi và kiểm tra cách diễn giải.
