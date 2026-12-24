---
id: "nmkhdl--19"
title: "Chọn biểu đồ theo mục tiêu"
description: "Chọn được loại biểu đồ phù hợp với câu hỏi, kiểu dữ liệu và cách trình bày cần thiết."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "truc-quan-hoa", "chon-bieu-do", "phan-tich-du-lieu"]
objectives:
  - "Giải thích vai trò của trực quan hóa và các mục tiêu biểu diễn dữ liệu."
  - "Phân biệt các câu hỏi về mối quan hệ, thời gian, xếp hạng, phân bố và so sánh."
  - "So sánh các nhóm biểu đồ thường dùng theo mục tiêu và đặc tính dữ liệu."
  - "Vận dụng quy trình chọn biểu đồ và nêu được giới hạn của lựa chọn."
prerequisites:
  - "Ôn tập: Phân tích và khám phá dữ liệu"
assessment: true
---

# Chọn biểu đồ theo mục tiêu
> [!SUMMARY] Tóm tắt nhanh
> Biểu đồ tốt bắt đầu từ câu hỏi cần trả lời và đặc tính dữ liệu, chứ không phải từ hình thức bắt mắt. Bài này giúp ghép mục tiêu phân tích với cách biểu diễn phù hợp và nhận ra giới hạn của từng lựa chọn.

## 1. Tổng quan
Trực quan hóa dữ liệu là kỹ thuật truyền đạt thông tin ẩn thông qua biểu diễn trực quan. Khi tập dữ liệu lớn hoặc có nhiều thuộc tính, biểu đồ giúp làm rõ các mối quan hệ phức tạp mà bảng số khó cho thấy ngay. Tuy nhiên, cùng một dữ liệu có thể được vẽ theo nhiều cách, và mỗi cách nhấn mạnh một khía cạnh khác nhau. Bài này mở đầu Module Trực quan hóa dữ liệu bằng cách tập trung vào câu hỏi “muốn người xem hiểu điều gì?”; các bài tiếp theo đi sâu vào cấu tạo và sử dụng từng họ biểu đồ.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của trực quan hóa và các mục tiêu biểu diễn dữ liệu.
- [ ] Phân biệt các câu hỏi về mối quan hệ, thời gian, xếp hạng, phân bố và so sánh.
- [ ] So sánh các nhóm biểu đồ thường dùng theo mục tiêu và đặc tính dữ liệu.
- [ ] Vận dụng quy trình chọn biểu đồ và nêu được giới hạn của lựa chọn.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ các ý trong [Ôn tập: Phân tích và khám phá dữ liệu](../04-phan-tich-kham-pha/04-on-tap-phan-tich-va-kham-pha-du-lieu.md), nhất là phân biệt biến dạng số, biến phân loại và quan sát theo thời gian. Mỗi thuộc tính của dữ liệu có thể xem là một **variable** (biến). Một biểu đồ mã hóa giá trị biến bằng vị trí, chiều dài, màu sắc, diện tích hoặc hình dạng; do đó cần biết biến nào đang được biểu diễn và đơn vị của nó.

## 4. Thử đoán trước
1. Nếu muốn biết đại lượng tăng hay giảm qua các thời điểm, bạn sẽ ưu tiên biểu đồ nào?
2. Nếu muốn sắp thứ tự các nhóm từ lớn nhất đến nhỏ nhất, nên để ý thuộc tính nào của biểu đồ?
3. Một biểu đồ cho thấy hai biến cùng tăng có đủ chứng minh biến này gây ra biến kia không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ mục tiêu
Năm mục tiêu thường gặp là tìm mối quan hệ, xem dữ liệu theo thời gian, thể hiện xếp hạng, quan sát phân bố và so sánh. Chúng có thể giao nhau. Chẳng hạn, so sánh doanh số giữa các nhóm qua nhiều tháng vừa là so sánh, vừa là dữ liệu theo thời gian. Hãy xác định câu hỏi chính trước, sau đó chọn biểu đồ làm câu trả lời dễ đọc nhất.

### 5.2. Mối quan hệ giữa các thuộc tính
Mục tiêu của biểu diễn mối quan hệ là cho thấy tương quan và sự phụ thuộc giữa các thuộc tính, để hiểu các tập dữ liệu kết hợp và tương tác với nhau như thế nào. Quan hệ **positive** (đồng biến) nghĩa là hai thuộc tính có xu hướng tăng hoặc giảm cùng nhau; **negative** (nghịch biến) nghĩa là một thuộc tính tăng trong khi thuộc tính kia có xu hướng giảm. Đây là mô tả xu hướng, không tự động khẳng định nguyên nhân.

Các lựa chọn thường gặp gồm **scatter plot** (biểu đồ phân tán), **histogram** (biểu đồ tần suất), **pair plot** (ma trận biểu đồ cặp) và **heat map** (bản đồ nhiệt). Scatter plot phù hợp khi đối chiếu hai biến số theo từng quan sát. Histogram chủ yếu cho thấy phân bố của một biến, không trực tiếp thể hiện quan hệ giữa hai biến; pair plot lặp lại scatter plot cho nhiều cặp biến và thường kèm phân bố trên đường chéo; heat map mã hóa giá trị trong ma trận bằng màu, ví dụ ma trận tương quan. Vì thế, ba loại sau có thể hỗ trợ khám phá quan hệ trong bối cảnh nhiều biến nhưng không thay thế cùng một câu hỏi.

### 5.3. Dữ liệu theo thời gian
Biểu diễn theo thời gian nhằm khám phá xu hướng hoặc thay đổi. Thời gian có thể là một thuộc tính liên kết các biến, giúp quan sát quan hệ giữa chúng ở từng mốc hoặc giai đoạn. **Line chart** (biểu đồ đường) thường hữu ích để theo dõi diễn biến liên tục hoặc theo chuỗi mốc có thứ tự. **Area chart** (biểu đồ vùng) tô phần dưới đường để nhấn mạnh quy mô; **stacked area chart** (biểu đồ vùng xếp chồng) cộng các thành phần thành tổng theo thời gian; **unstacked area chart** (biểu đồ vùng không xếp chồng) đặt các vùng riêng để so sánh diễn biến từng chuỗi.

### 5.4. Xếp hạng và so sánh
Xếp hạng biểu diễn thứ tự giữa các thuộc tính hoặc nhóm dữ liệu. Biểu đồ thanh ngang, thanh dọc, thanh nhóm, thanh xếp chồng và **lollipop chart** (biểu đồ kẹo que) đều có thể dùng, nhưng phục vụ cách đọc khác nhau. Thanh ngang thuận tiện khi tên nhóm dài; thanh dọc thường phù hợp với ít nhóm hoặc nhãn ngắn. Thanh nhóm đặt các chuỗi cạnh nhau để so sánh trong từng nhóm; thanh xếp chồng cho thấy tổng và phần đóng góp, nhưng làm khó so sánh các phần không nằm trên cùng một đường gốc.

Một số tài liệu gọi biểu đồ thanh ngang là “horizontal bar chart” và biểu đồ thanh dọc là “vertical bar chart” hoặc “column chart”. Cách gọi có thể khác nhau giữa công cụ; hãy kiểm tra hướng thanh và cấu trúc nhóm thay vì chỉ dựa vào tên.

### 5.5. Phân bố và các lựa chọn biểu diễn
Phân bố cho biết các giá trị của thuộc tính tập trung ở đâu, trải rộng ra sao, có nhiều cụm hay giá trị cực đoan không. Các biểu đồ thường dùng gồm histogram; **density curve with histogram** (đường mật độ cùng histogram); **density plot** (đường mật độ); **box plot** (biểu đồ hộp); **strip plot** (biểu đồ điểm dải); **violin plot** (biểu đồ violin); và **population pyramid** (tháp dân số). Histogram chia giá trị thành các khoảng; đường mật độ làm rõ hình dạng phân bố đã làm trơn; box plot tóm tắt trung vị và độ trải; strip plot giữ lại điểm quan sát; violin plot kết hợp hình dạng mật độ với cấu trúc đối xứng; tháp dân số thường đặt hai nhóm đối diện nhau theo các khoảng tuổi hoặc nhóm tương tự.

### 5.6. Chọn giữa các họ biểu đồ
Các biểu đồ trong mục tiêu so sánh gồm **bubble chart** (biểu đồ bong bóng), **bullet chart** (biểu đồ đạn), **pie chart** (biểu đồ tròn), **net pie chart** (biểu đồ tròn rỗng), **donut chart** (biểu đồ vành khuyên), **treemap** (bản đồ cây), **diverging bar** (biểu đồ thanh phân kỳ), **choropleth map** (bản đồ tô màu theo vùng) và **bubble map** (bản đồ bong bóng). Một số tên như net pie chart có cách dùng khác nhau giữa công cụ; cần xem cấu trúc cụ thể trước khi chọn. Biểu đồ tròn và vành khuyên nhấn mạnh tỷ trọng của các phần trong một tổng; treemap dùng diện tích các ô để mã hóa phần; bản đồ tô màu dùng màu theo khu vực; bản đồ bong bóng dùng vị trí địa lý và kích thước điểm. Bullet chart thường so giá trị với mục tiêu hoặc ngưỡng tham chiếu.

Bảng dưới đây tóm tắt câu hỏi và lựa chọn ban đầu. Đây là điểm khởi đầu, không phải quy tắc cứng.

| Câu hỏi chính | Lựa chọn thường cân nhắc | Điểm cần kiểm tra |
|---|---|---|
| Hai biến số thay đổi cùng nhau không? | Scatter plot; heat map khi có ma trận nhiều cặp | Quan hệ không đồng nghĩa với nguyên nhân |
| Giá trị biến phân bố ra sao? | Histogram, density plot, box plot | Histogram phụ thuộc cách chia khoảng |
| Đại lượng đổi theo thời gian thế nào? | Line chart, area chart | Thời gian phải có thứ tự hợp lý |
| Nhóm nào cao hơn hoặc đứng trước? | Bar chart ngang hoặc dọc, lollipop | Sắp xếp nhóm và giữ trục dễ đọc |
| Thành phần nào chiếm bao nhiêu? | Stacked bar/area, pie, donut, treemap | So sánh phần nhỏ có thể khó |
| Dữ liệu gắn với địa điểm ra sao? | Choropleth hoặc bubble map | Tránh để diện tích địa lý gây hiểu nhầm |

### 5.7. Quy trình chọn nhanh
```mermaid
flowchart TD
    A["Nêu câu hỏi"] --> B["Xác định biến và kiểu dữ liệu"]
    B --> C["Chọn mục tiêu biểu diễn"]
    C --> D["Chọn họ biểu đồ phù hợp"]
    D --> E["Kiểm tra nhãn, đơn vị và giới hạn"]
```

## 6. Giải thích chi tiết
Lựa chọn biểu đồ phụ thuộc vào mục đích dữ liệu và đặc tính dữ liệu. “Mục đích” là điều người xem cần biết: thứ hạng, thay đổi, phân bố hay quan hệ. “Đặc tính” gồm kiểu biến, số nhóm, số quan sát, thứ tự thời gian và việc các giá trị có tạo thành tổng hay không. Một biểu đồ có thể đúng về kỹ thuật nhưng vẫn không phù hợp nếu khiến người xem phải đoán đơn vị hoặc so sánh bằng mắt quá khó.

Bốn loại biểu đồ thanh thường dùng là thanh ngang, thanh dọc, thanh nhóm và thanh xếp chồng. Chọn thanh nhóm khi muốn so sánh nhiều chuỗi trong từng nhóm bằng chiều dài thanh chung gốc. Chọn thanh xếp chồng khi tổng và cơ cấu tổng là trọng tâm. Nếu mục tiêu chính là xếp hạng, sắp thanh theo giá trị thường giúp đọc nhanh hơn, trừ khi thứ tự danh mục vốn có ý nghĩa như ngày trong tuần.

> [!TIP] Mẹo
> Hãy viết câu trả lời mà biểu đồ cần làm rõ thành một câu ngắn. Ví dụ: “Nhóm nào có giá trị cao nhất?” thường dẫn đến biểu đồ xếp hạng; “giá trị đổi ra sao qua các tháng?” gợi ý biểu đồ theo thời gian.

Quan hệ dương hay âm chỉ nói về chiều biến thiên cùng hoặc ngược. Nếu các điểm trên scatter plot có xu hướng đi lên, hai biến có thể đồng biến; xu hướng đi xuống gợi ý nghịch biến. Một biến thứ ba, cách thu thập dữ liệu hoặc yếu tố ngẫu nhiên có thể giải thích quan sát đó. Không nên diễn giải quan hệ thành quan hệ nhân quả nếu thiết kế phân tích không hỗ trợ kết luận ấy.

> [!WARNING] Cảnh báo
> Không dùng diện tích hoặc màu sắc thay cho giá trị chính mà không chú giải rõ. Người đọc khó so sánh diện tích và sắc độ chính xác bằng chiều dài thanh hoặc vị trí điểm.

Kích thước dữ liệu cũng ảnh hưởng lựa chọn. Nhiều nhóm làm biểu đồ thanh chật; nhiều biến làm pair plot khó đọc; quá nhiều chuỗi làm biểu đồ đường rối. Khi đó, có thể lọc theo câu hỏi, tách thành các biểu đồ nhỏ hoặc dùng một biểu diễn tóm tắt. Luôn nêu rõ phần dữ liệu nào được hiển thị để người đọc không nhầm một lát cắt với toàn bộ dữ liệu.

> [!NOTE] Ghi chú
> Histogram mô tả phân bố một biến bằng các khoảng giá trị. Nó có thể hỗ trợ khám phá dữ liệu, nhưng không phải biểu đồ mặc định để biểu diễn quan hệ giữa hai thuộc tính. Muốn xem hai biến số, scatter plot thường trực tiếp hơn.

## 7. Ví dụ minh họa
Giả sử một cửa hàng ghi lại số đơn hàng của ba nhóm sản phẩm theo từng tháng và muốn trình bày kết quả cho nhóm vận hành. Ta đi từng bước:

1. **Nêu câu hỏi.** Nhóm cần biết nhóm nào đóng góp nhiều đơn hàng và tổng số đơn thay đổi ra sao theo thời gian.
2. **Xác định biến.** Có tháng (biến thời gian), nhóm sản phẩm (biến phân loại) và số đơn (biến số). Tháng có thứ tự; nhóm sản phẩm không có thứ tự tự nhiên.
3. **Tách hai mục tiêu.** Để xem thứ hạng nhóm trong một tháng, dùng thanh ngang sắp theo số đơn. Để xem xu hướng tổng theo các tháng, dùng line chart. Nếu cần thấy cả tổng lẫn phần đóng góp của từng nhóm theo thời gian, stacked area chart có thể phù hợp.
4. **Kiểm tra giới hạn.** Vùng xếp chồng giúp thấy tổng nhưng đường của các nhóm phía trên không cùng chung mốc bắt đầu, nên khó so sánh chính xác từng nhóm. Nếu so sánh từng nhóm là trọng tâm, dùng nhiều đường hoặc biểu đồ thanh nhóm theo từng tháng, tùy số chuỗi và độ dễ đọc.
5. **Hoàn thiện thông tin.** Ghi đơn vị “số đơn”, đặt nhãn tháng rõ ràng, chú giải nhóm và không diễn giải biến động thành nguyên nhân nếu chỉ có dữ liệu quan sát.

Theo cách này, cùng bộ dữ liệu có thể cần hơn một biểu đồ vì mỗi biểu đồ trả lời một câu hỏi riêng.

## 8. Thực hành
Một thư viện muốn xem số lượt mượn sách theo thể loại trong từng tháng, phân bố lượt mượn của từng cuốn sách, và mối liên hệ giữa số lượt mượn với số bản sách đang có. Hãy đề xuất biểu đồ cho mỗi câu hỏi và nêu một giới hạn cần lưu ý.

- [ ] Ghi loại biến và mục tiêu chính cho từng câu hỏi.
- [ ] Chọn biểu đồ theo thời gian hoặc so sánh cho lượt mượn theo thể loại.
- [ ] Chọn biểu đồ phân bố cho lượt mượn từng cuốn.
- [ ] Chọn biểu đồ quan hệ cho lượt mượn và số bản.
- [ ] Nêu một nguy cơ diễn giải sai hoặc giới hạn đọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Lượt mượn theo thể loại qua từng tháng: line chart nếu cần theo dõi nhiều chuỗi và số chuỗi còn dễ đọc; stacked area chart nếu muốn nhấn mạnh tổng cùng phần đóng góp, nhưng khó so sánh các thể loại nằm phía trên.
- Phân bố lượt mượn của từng cuốn: histogram hoặc box plot. Histogram cho hình dạng phân bố; box plot tóm tắt trung vị và độ trải nhưng không hiện từng điểm.
- Quan hệ giữa lượt mượn và số bản: scatter plot, mỗi điểm là một cuốn sách. Xu hướng dương không chứng minh số bản gây ra lượt mượn cao, vì nhu cầu hoặc mức độ phổ biến có thể liên quan đến cả hai.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tương quan với nguyên nhân** — hai biến cùng tăng hoặc giảm chưa chứng minh biến này gây ra biến kia.
- **Nhầm histogram với biểu đồ quan hệ** — histogram cho phân bố một biến; scatter plot thể hiện cặp giá trị của hai biến số.
- **Nhầm thanh nhóm với thanh xếp chồng** — thanh nhóm giúp đối chiếu chuỗi cạnh nhau; thanh xếp chồng nhấn mạnh tổng và thành phần.
- **Nhầm mọi biểu đồ so sánh đều tương đương** — pie, treemap, bản đồ và thanh mã hóa dữ liệu bằng cách khác nhau; chọn theo loại câu hỏi và khả năng đọc.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân, dùng ví dụ của riêng bạn:

1. Vì sao cần xác định câu hỏi trước khi chọn biểu đồ?
2. Khi nào biểu đồ thanh ngang hữu ích hơn thanh dọc?
3. Phân biệt biểu đồ phân bố với biểu đồ thể hiện quan hệ giữa hai biến.
4. Nêu một giới hạn của biểu đồ xếp chồng hoặc bản đồ tô màu theo vùng.

## 11. Câu hỏi ôn tập

### Câu 1
Muốn xem hai biến số thay đổi cùng nhau như thế nào theo từng quan sát, lựa chọn nào trực tiếp nhất?

A. Scatter plot, mỗi điểm biểu diễn một cặp giá trị  
B. Histogram, chia một biến thành các khoảng  
C. Pie chart, biểu diễn các phần của một tổng  
D. Bar chart, xếp các nhóm theo chiều dài thanh  

**Đáp án:** A. **Giải thích:** Scatter plot đặt hai biến lên hai trục để quan sát quan hệ; các lựa chọn còn lại chủ yếu biểu diễn phân bố một biến, tỷ trọng hoặc thứ hạng nhóm.

### Câu 2
Khi nào stacked area chart thường hữu ích nhất?

A. Khi cần xác định chính xác từng điểm cực trị của một biến  
B. Khi cần xem tổng và phần đóng góp của các chuỗi qua thời gian  
C. Khi cần kiểm tra tương quan giữa hai biến số theo từng quan sát  
D. Khi cần sắp thứ tự tên nhóm dài theo giá trị  

**Đáp án:** B. **Giải thích:** Vùng xếp chồng thể hiện tổng theo thời gian và thành phần của tổng; scatter plot hợp với quan hệ hai biến, thanh ngang với xếp hạng, còn cực trị cần biểu đồ phù hợp khác.

### Câu 3
Cần xếp hạng các danh mục có tên dài theo một giá trị số. Lựa chọn nào thường dễ đọc nhất?

A. Donut chart với nhiều lát nhỏ  
B. Line chart nối các danh mục không có thứ tự  
C. Bar chart ngang với nhãn danh mục bên cạnh  
D. Density plot làm trơn các giá trị danh mục  

**Đáp án:** C. **Giải thích:** Thanh ngang dành chỗ cho nhãn dài và cho phép so sánh chiều dài từ chung một gốc; các lựa chọn kia không biểu diễn xếp hạng danh mục rõ bằng.

### Câu 4
Cần xem đồng thời mối liên hệ giữa một số biến số trong cùng một tập quan sát. (chọn nhiều)

A. Pair plot để xem nhiều cặp biến và phân bố trên đường chéo  
B. Pie chart để xem tỷ trọng của một biến phân loại  
C. Heat map để mã hóa ma trận giá trị như tương quan bằng màu  
D. Scatter plot cho từng cặp biến số cần khảo sát  

**Đáp án:** A, C, D. **Giải thích:** Pair plot, heat map của ma trận và scatter plot cho cặp biến đều có thể hỗ trợ khảo sát quan hệ; pie chart chủ yếu thể hiện tỷ trọng thành phần.

### Câu 5
Đúng hay sai: Nếu hai thuộc tính có tương quan dương, có thể kết luận thuộc tính thứ nhất gây ra sự tăng của thuộc tính thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan dương chỉ mô tả xu hướng cùng chiều; cần thiết kế và bằng chứng phù hợp để kết luận nhân quả.

### Câu 6
Biểu đồ nào thường tóm tắt trung vị và độ trải của một biến, đồng thời có thể so sánh phân bố giữa các nhóm?

A. Bubble map  
B. Stacked bar chart  
C. Line chart  
D. Box plot  

**Đáp án:** D. **Giải thích:** Box plot tóm tắt trung vị và độ trải theo cấu trúc hộp và râu; các lựa chọn khác tập trung vào vị trí địa lý, thành phần hoặc diễn biến thời gian.

### Câu 7
Vì sao chọn biểu đồ phải xét cả mục đích lẫn đặc tính dữ liệu? Nêu một ví dụ về việc hai câu hỏi từ cùng bộ dữ liệu có thể cần hai biểu đồ khác nhau.

**Đáp án:** Mục đích cho biết thông tin cần làm rõ, còn đặc tính dữ liệu quyết định cách mã hóa có thể đọc được. Chẳng hạn, dữ liệu đơn hàng theo nhóm và tháng có thể dùng thanh ngang để xếp hạng nhóm trong một tháng, nhưng dùng biểu đồ đường để xem tổng đơn thay đổi qua các tháng.

## 12. Tóm tắt kiến thức
- Trực quan hóa truyền đạt thông tin ẩn và làm rõ quan hệ trong dữ liệu lớn.
- Năm mục tiêu thường gặp là quan hệ, thời gian, xếp hạng, phân bố và so sánh.
- Chọn biểu đồ dựa trên câu hỏi, kiểu biến, thứ tự và số nhóm; không chỉ dựa trên hình thức.
- Scatter plot thường phù hợp với quan hệ hai biến số; histogram, box plot và density plot mô tả phân bố theo những cách khác nhau.
- Biểu đồ đường và vùng hỗ trợ dữ liệu thời gian; nhóm thanh khác với xếp chồng ở trọng tâm so sánh.
- Tương quan không tự chứng minh quan hệ nhân quả; mọi biểu đồ đều có giới hạn đọc và diễn giải.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Nguyên lý thiết kế trực quan hóa dữ liệu.
- Các khái niệm biểu đồ: scatter plot, histogram, box plot, line chart và bar chart.

## 14. Bài học tiếp theo
[Biểu đồ thanh, đường, vùng, histogram và scatter](./02-bieu-do-thanh-duong-vung-histogram-va-scatter.md) sẽ giúp bạn đọc và sử dụng chi tiết các loại biểu đồ nền tảng đã chọn theo mục tiêu.
