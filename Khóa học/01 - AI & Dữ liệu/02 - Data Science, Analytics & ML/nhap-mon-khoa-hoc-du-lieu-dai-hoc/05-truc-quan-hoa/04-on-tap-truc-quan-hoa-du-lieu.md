---
id: "nmkhdl--22"
title: "Ôn tập: Trực quan hóa dữ liệu"
description: "Hệ thống hóa cách chọn và đọc biểu đồ để truyền đạt quan hệ, xu hướng, thứ hạng, phân bố và so sánh dữ liệu."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "truc-quan-hoa", "bieu-do", "phan-tich-du-lieu"]
objectives:
  - "Giải thích mục tiêu của trực quan hóa và năm mục đích biểu diễn dữ liệu."
  - "So sánh các biểu đồ theo loại dữ liệu và câu hỏi phân tích."
  - "Nhận diện cấu trúc cơ bản của biểu đồ mạng, tree map và tọa độ song song."
  - "Vận dụng kiến thức để chọn biểu đồ phù hợp trong tình huống cụ thể."
prerequisites:
  - "Box, violin, heatmap, đồ thị, tree map và đa chiều"
assessment: true
---

# Ôn tập: Trực quan hóa dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống cách dùng biểu đồ để biến dữ liệu thành thông tin dễ đọc và chọn hình thức phù hợp với câu hỏi. Việc chọn sai biểu đồ có thể che khuất phân bố, xu hướng hoặc quan hệ mà ta cần hiểu.

## 1. Tổng quan

Module này đi từ mục đích biểu diễn đến cách đọc nhiều loại biểu đồ. Ta đã xem xét biểu đồ thanh cho danh mục và thứ hạng, biểu đồ đường và vùng cho dữ liệu liên tục hoặc theo thời gian, histogram và các biểu đồ phân bố, scatter plot và regression plot cho quan hệ, cùng heatmap, đồ thị, tree map và tọa độ song song cho dữ liệu phức tạp hơn.

Trực quan hóa là kỹ thuật truyền đạt thông tin ẩn trong dữ liệu bằng biểu diễn trực quan. Mục tiêu không phải làm hình ảnh đẹp cho riêng nó, mà là giúp người đọc nhận ra mẫu, so sánh giá trị và đặt câu hỏi đúng. Trước khi vẽ, cần xác định mục đích và đặc tính dữ liệu: biến là liên tục hay rời rạc, có chiều thời gian hay không, có cấu trúc phân cấp hay nhiều biến cần xem đồng thời.

Bài ôn tập giúp bạn nối các lựa chọn ấy thành một quy trình: xác định câu hỏi, nhận diện kiểu dữ liệu, chọn biểu đồ, rồi kiểm tra xem biểu đồ có trả lời được câu hỏi mà không gây hiểu lầm hay không.

## 2. Mục tiêu học tập

- [ ] Giải thích năm mục đích thường gặp: quan hệ, thời gian, xếp hạng, phân bố và so sánh.
- [ ] Phân biệt biểu đồ thanh với histogram, biểu đồ đường với biểu đồ vùng, và box plot với violin plot.
- [ ] Mô tả cách đọc heatmap, graph visualization, tree map và parallel coordinates.
- [ ] Chọn biểu đồ phù hợp cho một tình huống dữ liệu và giải thích lựa chọn.

## 3. Kiến thức cần chuẩn bị

Ôn lại cách chọn biểu đồ theo mục tiêu trong [Chọn biểu đồ theo mục tiêu](./01-chon-bieu-do-theo-muc-tieu.md), cũng như đặc điểm của thanh, đường, vùng, histogram và scatter trong [Biểu đồ thanh, đường, vùng, histogram và scatter](./02-bieu-do-thanh-duong-vung-histogram-va-scatter.md). Bài này nối tiếp [Box, violin, heatmap, đồ thị, tree map và đa chiều](./03-box-violin-heatmap-do-thi-tree-map-va-da-chieu.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Câu hỏi phân tích"] --> B["Mục đích biểu diễn"]
    B --> C["Quan hệ"]
    B --> D["Thời gian"]
    B --> E["Xếp hạng và so sánh"]
    B --> F["Phân bố"]
    C --> G["Scatter và heatmap"]
    D --> H["Đường và vùng"]
    E --> I["Thanh và tree map"]
    F --> J["Histogram, box và violin"]
```

Bắt đầu từ câu hỏi thay vì từ loại biểu đồ bạn thích. Quan hệ giữa hai biến thường được khảo sát bằng scatter plot; heatmap tóm tắt nhiều cặp biến bằng màu. Khi trục thời gian quan trọng, đường biểu diễn diễn biến còn vùng nhấn mạnh lượng tích lũy hoặc quy mô. Thanh giúp so sánh danh mục, còn histogram chia biến số thành các khoảng để quan sát phân bố. Tree map hữu ích khi dữ liệu phân cấp chiếm không gian hạn chế.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data visualization** (trực quan hóa dữ liệu) | Kỹ thuật truyền đạt thông tin ẩn bằng biểu diễn trực quan. | Dùng biểu đồ để thấy nhóm nào có giá trị cao hơn. |
| **Variable** (biến) | Một thuộc tính của dữ liệu được ghi nhận hoặc đo lường. | Tuổi và số lần mua là hai biến. |
| **Positive relationship** (quan hệ thuận) | Hai thuộc tính có xu hướng thay đổi cùng chiều. | Khi một biến tăng, biến kia thường cũng tăng. |
| **Negative relationship** (quan hệ nghịch) | Hai thuộc tính có xu hướng thay đổi ngược chiều. | Một biến tăng trong khi biến kia thường giảm. |
| **Scatter plot** (biểu đồ phân tán) | Các điểm trên hai trục biểu diễn quan sát của hai biến, giúp xem quan hệ và mẫu xu hướng. | Mỗi điểm có tọa độ là hai giá trị đo được. |
| **Marginal histogram** (histogram lề) | Histogram gắn với các trục của scatter plot để xem phân bố riêng của từng biến. | Có thể nhìn phân bố X và Y cạnh đám mây điểm. |
| **Histogram** (biểu đồ tần suất) | Chia biến số thành các khoảng (bins) rồi đếm số quan sát trong từng khoảng để ước tính phân bố. | Cột biểu thị số quan sát rơi vào mỗi khoảng tuổi. |
| **Line chart** (biểu đồ đường) | Nối các điểm theo trục tọa độ; thường dùng cho giá trị định lượng liên tục hoặc thay đổi theo thời gian. | Nối các mức đo theo thứ tự thời gian. |
| **Area chart** (biểu đồ vùng) | Biến thể của biểu đồ đường, tô phần giữa đường và trục X hoặc giữa hai đường để nhấn mạnh quy mô thay đổi. | Tô vùng dưới đường diễn biến. |
| **Stacked bar chart** (biểu đồ thanh xếp chồng) | Ghép các phân đoạn thành tổng của mỗi nhóm, cho thấy thành phần và tổng. | Mỗi thanh là một nhóm, từng đoạn là một loại thành phần. |
| **Box plot** (biểu đồ hộp) | Tóm tắt phân bố bằng các phần tư, trung vị và râu; có thể giúp nhận diện ngoại lệ, độ phân tán và độ lệch. | So sánh trung vị và khoảng tứ phân vị giữa nhóm. |
| **Violin plot** (biểu đồ violin) | Kết hợp cách tóm tắt của box plot với mật độ; phần rộng biểu thị mật độ cao hơn. | Hai phần phình khác nhau cho thấy hình dạng phân bố khác nhau. |
| **Regression plot** (biểu đồ hồi quy) | Biểu diễn các điểm và đường hồi quy để xem xu hướng quan hệ, thường là tuyến tính. | Có thể khảo sát liên hệ giữa quy mô nhóm và tiền tip. |
| **Heatmap** (bản đồ nhiệt) | Thay số trong ma trận bằng màu để tóm tắt giá trị hoặc quan hệ giữa hàng và cột. | Màu ô mã hóa mức độ liên hệ giữa hai biến. |
| **Graph visualization** (trực quan hóa đồ thị) | Dùng nút và cạnh để biểu diễn thực thể cùng quan hệ, kể cả quan hệ trừu tượng, phi định lượng. | Nút là người, cạnh là mối liên hệ. |
| **Node degree** (bậc nút) | Số cạnh nối với một nút; đồ thị có hướng phân biệt cạnh đi vào và đi ra. | In-degree đếm cạnh vào, out-degree đếm cạnh ra. |
| **Tree** (cây) | Cấu trúc liên thông tối thiểu có N nút và N−1 cạnh; nút cha có thể có nhiều nút con. | Cây thư mục gồm một nút gốc và các nhánh. |
| **Hierarchy** (phân cấp) | Cấu trúc đồ thị có hướng không chu trình và có nút gốc. | Các nhóm con nằm dưới nhóm cha. |
| **Tree map** (bản đồ cây) | Biểu diễn dữ liệu phân cấp bằng các vùng chữ nhật; diện tích mã hóa lượng, màu giúp phân biệt hoặc bổ sung thông tin. | Các vùng lớn hơn tương ứng giá trị lớn hơn. |
| **Parallel coordinates** (tọa độ song song) | Nhiều trục song song, mỗi trục là một biến; một quan sát là đường nối các giá trị qua các trục. | Mỗi đường mô tả một đối tượng qua nhiều thuộc tính. |
| **Positive / negative correlation** (tương quan thuận / nghịch) | Mô tả xu hướng hai biến biến đổi cùng chiều hoặc ngược chiều; tương quan tự nó không chứng minh quan hệ nhân quả. | Scatter plot có thể cho thấy xu hướng, không khẳng định nguyên nhân. |

## 6. Ví dụ minh họa

**Câu mẫu A — chọn giữa bar chart và histogram.** Giả sử một nhóm muốn so sánh số đơn hàng giữa các danh mục sản phẩm. Chọn biểu đồ thanh vì danh mục là các nhóm rời rạc và chiều cao thanh biểu diễn giá trị từng nhóm. Histogram không phù hợp: nó gom một biến số liên tục vào bins để xem phân bố, chứ không so sánh tên danh mục. Biểu đồ đường cũng không cần thiết vì không có trục thời gian hay chuỗi liên tục.

**Câu mẫu B — chọn biểu đồ cho nhiều biến.** Giả sử nhà phân tích muốn xem đồng thời nhiều thuộc tính của từng quan sát và tìm mẫu giữa các biến. Parallel coordinates phù hợp: mỗi trục dọc là một biến, mỗi quan sát tạo thành một polyline đi qua giá trị trên các trục. Scatter plot chỉ thể hiện hai biến trong một khung; histogram lề bổ sung phân bố của hai biến đó chứ không mở rộng thành nhiều trục. Heatmap có thể tóm tắt quan hệ theo cặp nhưng không giữ đường đi của từng quan sát.

**Câu mẫu C — hiểu quan hệ thuận và nghịch.** Nếu các điểm scatter plot có xu hướng đi lên từ trái sang phải, đó là quan hệ thuận; nếu xu hướng đi xuống, đó là quan hệ nghịch. Không chọn kết luận “X gây ra Y” trong cả hai trường hợp, vì hình dạng tương quan chỉ mô tả đồng biến thiên. Các điểm phân tán cũng có thể không thể hiện xu hướng rõ, hoặc xu hướng phi tuyến mà một đường hồi quy tuyến tính không tóm tắt tốt.

## 7. Những lỗi thường gặp

- **Bar chart và histogram:** thanh so sánh danh mục rời rạc; histogram phân nhóm giá trị số vào các khoảng. Khoảng histogram thường kề nhau vì biến đang được xem là liên tục.
- **Line chart và area chart:** cả hai có thể thể hiện thay đổi liên tục theo thời gian; area chart tô vùng để nhấn mạnh quy mô. Với nhiều chuỗi xếp chồng, cần lưu ý phần trên cùng là tổng tích lũy, không phải giá trị riêng của một nhóm.
- **Stacked bar và grouped bar:** thanh xếp chồng cho thấy tổng và thành phần; thanh nhóm đặt các cột cạnh nhau, thuận tiện so sánh từng thành phần giữa nhóm.
- **Box plot và violin plot:** box plot tóm tắt bằng phần tư và trung vị; violin plot cho thấy hình dạng mật độ chi tiết hơn. Phần rộng của violin biểu thị mật độ cao, không phải giá trị lớn.
- **Tương quan và nhân quả:** xu hướng trong scatter plot hoặc regression plot không chứng minh biến này gây ra biến kia.
- **Tree và hierarchy:** cây là cấu trúc không chu trình, liên thông với N−1 cạnh; phân cấp có hướng và có nút gốc. Không phải mọi đồ thị mạng đều là cây.
- **Tree map và biểu đồ thanh:** tree map tiết kiệm không gian cho nhiều mục phân cấp; so sánh độ dài thanh thường chính xác hơn so sánh diện tích khi cần đọc chênh lệch nhỏ.
- **Thời gian trên trục:** thời gian có thể là thuộc tính liên kết để khảo sát các biến thay đổi cùng nhau. Đường nối có ý nghĩa khi thứ tự và tính liên tục của trục được xác định rõ.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu cốt lõi của trực quan hóa dữ liệu là gì?

A. Thay thế hoàn toàn việc kiểm tra chất lượng dữ liệu bằng hình ảnh  
B. Truyền đạt thông tin và mẫu ẩn bằng biểu diễn trực quan  
C. Chuyển mọi thuộc tính thành một con số duy nhất  
D. Làm cho dữ liệu lớn luôn nhỏ hơn về dung lượng  

**Đáp án:** B. **Giải thích:** Trực quan hóa làm rõ thông tin và quan hệ. Nó không tự làm sạch hay nén dữ liệu.

### Câu 2

Một nhóm muốn quan sát mối quan hệ giữa hai biến định lượng và tìm xu hướng giữa các quan sát. Biểu đồ nào phù hợp nhất?

A. Tree map  
B. Pie chart  
C. Scatter plot  
D. Stacked bar chart  

**Đáp án:** C. **Giải thích:** Scatter plot đặt hai biến lên hai trục và mỗi điểm là một quan sát; các lựa chọn kia chủ yếu biểu diễn thành phần hoặc danh mục.

### Câu 3

Đúng hay sai: Histogram chia một biến số thành các khoảng giá trị rồi đếm số quan sát trong mỗi khoảng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là cách tạo histogram; các khoảng gọi là bins.

### Câu 4

Giả sử một cửa hàng muốn so sánh số lượng của các danh mục sản phẩm rời rạc. Cách biểu diễn nào phù hợp nhất?

A. Histogram, vì cần đặt tên danh mục thành bins liên tục  
B. Line chart, vì mọi danh mục đều tạo thành chuỗi thời gian  
C. Violin plot, vì mỗi danh mục là một mật độ xác suất  
D. Vertical bar chart, vì mỗi cột có thể biểu diễn một danh mục và giá trị đo  

**Đáp án:** D. **Giải thích:** Biểu đồ cột phù hợp để so sánh giá trị giữa các danh mục. Histogram dành cho phân bố biến số; đường và violin không phải lựa chọn trực tiếp cho số lượng theo danh mục.

### Câu 5

Một thanh xếp chồng có hai phân đoạn mang giá trị 4 và 3. Tổng chiều dài thanh là bao nhiêu? (Tính tay.)

A. 7  
B. 1  
C. 12  
D. 4  

**Đáp án:** A. **Giải thích:** Tổng bằng 4 + 3 = 7. Các đáp án còn lại không phải tổng hai phân đoạn.

### Câu 6

Đúng hay sai: Trong biểu đồ violin, vùng rộng hơn thường biểu thị mật độ dữ liệu cao hơn ở mức giá trị tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độ rộng của violin mã hóa mật độ ước tính; nó không trực tiếp biểu thị giá trị lớn hay nhỏ.

### Câu 7

Heatmap thường dùng cách nào để tóm tắt dữ liệu dạng hàng và cột?

A. Nối mọi ô thành một đường hồi quy duy nhất  
B. Dùng màu sắc để mã hóa giá trị hoặc quan hệ trong ô  
C. Biến tất cả hàng thành các nút trong cây  
D. Dùng diện tích mỗi ô thay cho mọi nhãn trục  

**Đáp án:** B. **Giải thích:** Heatmap mã hóa thông tin trong ma trận bằng màu. Nó phù hợp để xem mẫu nhiều biến nhưng vẫn cần thang màu dễ diễn giải.

### Câu 8

Đúng hay sai: Một cây liên thông có N nút và N−1 cạnh, đồng thời không có chu trình.

A. Sai  
B. Đúng  

**Đáp án:** B. **Giải thích:** Đây là đặc trưng cơ bản của cây. Cây có thể được định hướng để biểu diễn quan hệ cha con.

### Câu 9

Trong một đồ thị có hướng, in-degree của một nút là gì?

A. Số cạnh đi vào nút  
B. Số cạnh đi ra khỏi nút  
C. Tổng số nút trong thành phần liên thông  
D. Số đường đi giữa hai nút bất kỳ  

**Đáp án:** A. **Giải thích:** In-degree đếm cạnh đi vào; out-degree đếm cạnh đi ra.

### Câu 10

Giả sử một đơn vị cần hiển thị nhiều danh mục phân cấp trong diện tích màn hình hạn chế; lượng của mỗi mục cần được thể hiện bằng diện tích. Biểu đồ nào phù hợp?

A. Marginal histogram  
B. Regression plot  
C. Tree map  
D. Strip plot  

**Đáp án:** C. **Giải thích:** Tree map biểu diễn cấu trúc phân cấp bằng các vùng có diện tích tương ứng lượng. Ba biểu đồ còn lại không nhắm tới cấu trúc phân cấp gọn như vậy.

### Câu 11

Biểu đồ tọa độ song song biểu diễn một quan sát nhiều biến như thế nào?

A. Bằng một cột duy nhất, chiều cao là tổng các biến  
B. Bằng một polyline nối các giá trị qua những trục song song  
C. Bằng một ô màu đại diện cho mọi thuộc tính  
D. Bằng một vòng tròn có bán kính bằng bậc nút  

**Đáp án:** B. **Giải thích:** Mỗi trục là một biến; đường nối thể hiện giá trị của một quan sát lần lượt qua các trục.

### Câu 12

Một scatter plot cho thấy hai biến có xu hướng tăng cùng nhau. Kết luận nào an toàn nhất?

A. Biến thứ nhất chắc chắn gây ra biến thứ hai  
B. Hai biến không thể có ngoại lệ  
C. Biểu đồ chứng minh mọi quan sát nằm trên một đường thẳng  
D. Có dấu hiệu quan hệ thuận, nhưng chưa đủ để kết luận nhân quả  

**Đáp án:** D. **Giải thích:** Mẫu đi lên gợi ý quan hệ thuận. Tương quan không tự chứng minh nhân quả, và điểm dữ liệu vẫn có thể phân tán hoặc có ngoại lệ.

### Câu 13

Nêu một khác biệt quan trọng giữa box plot và violin plot.

**Đáp án:** Box plot tóm tắt phân bố bằng các phần tư, trung vị và râu. Violin plot bổ sung hình dạng mật độ, trong đó phần rộng thể hiện mật độ cao hơn.

### Câu 14

Khi nào biểu đồ đường thường là lựa chọn thích hợp? Nêu hai đặc điểm của trục.

**Đáp án:** Khi cần xem giá trị định lượng liên tục hoặc xu hướng theo thời gian. Trục X thường là thời gian hoặc chuỗi liên tục, còn trục Y biểu diễn giá trị định lượng.

### Câu 15

Đúng hay sai: Trong biểu đồ thanh xếp chồng, tổng mỗi thanh bằng tổng các phân đoạn cấu thành thanh đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các phân đoạn được đặt nối tiếp và cộng lại thành tổng của nhóm.

## 9. Tóm tắt kiến thức

- Chọn biểu đồ theo câu hỏi, mục đích và đặc tính dữ liệu; năm mục đích chính là quan hệ, thời gian, xếp hạng, phân bố và so sánh.
- Scatter plot xem quan hệ giữa hai biến; histogram xem phân bố một biến số qua các bins.
- Biểu đồ thanh so sánh danh mục; biểu đồ đường và vùng thể hiện diễn biến liên tục hoặc theo thời gian.
- Box plot tóm tắt bằng phần tư và trung vị; violin plot bổ sung hình dạng mật độ.
- Heatmap mã hóa ma trận bằng màu; đồ thị dùng nút và cạnh để biểu diễn quan hệ.
- Tree map biểu diễn dữ liệu phân cấp bằng vùng; tọa độ song song mô tả quan sát qua nhiều biến.
- Một mẫu tương quan không đủ chứng minh nhân quả; cần diễn giải biểu đồ trong bối cảnh dữ liệu.

## 10. Bài học tiếp theo

Tiếp tục với [Học máy là gì và biểu diễn bài toán](../06-hoc-may/01-hoc-may-la-gi-va-bieu-dien-bai-toan.md), nơi dữ liệu và biến được đặt vào bài toán học máy.
