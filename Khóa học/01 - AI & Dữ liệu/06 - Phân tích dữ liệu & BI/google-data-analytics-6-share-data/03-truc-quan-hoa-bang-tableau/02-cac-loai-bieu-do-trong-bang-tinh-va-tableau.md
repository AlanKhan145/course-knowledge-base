---
id: "gda-share--16"
title: "Các loại biểu đồ trong bảng tính và trong Tableau"
description: "Phân biệt các loại biểu đồ phổ biến trong bảng tính và Tableau, chọn biểu đồ phù hợp với câu hỏi dữ liệu và tạo biểu đồ cơ bản."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "bieu-do"]
objectives:
  - "Liệt kê và so sánh các loại biểu đồ phổ biến trong bảng tính."
  - "Giải thích mục đích của các loại biểu đồ có trong Tableau."
  - "Chọn biểu đồ phù hợp với kiểu dữ liệu và câu hỏi phân tích."
  - "Mô tả các bước tạo biểu đồ trong Google Sheets và Microsoft Excel."
prerequisites:
  - "Tableau là gì: mục đích, tính năng và các công cụ thay thế"
assessment: true
---

# Các loại biểu đồ trong bảng tính và trong Tableau
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nối câu hỏi phân tích với loại biểu đồ phù hợp, từ biểu đồ quen thuộc trong bảng tính đến các biểu đồ có sẵn trong Tableau. Lựa chọn đúng giúp người xem nhận ra so sánh, xu hướng, phân phối hoặc vị trí địa lý dễ hơn.

## 1. Tổng quan
Trong bài [Tableau là gì: mục đích, tính năng và các công cụ thay thế](./01-tableau-la-gi-muc-dich-tinh-nang-va-cong-cu-thay-the.md), bạn đã làm quen với Tableau như một công cụ trực quan hóa. Bước tiếp theo là nhận biết biểu đồ nào phù hợp với câu hỏi đang đặt ra. Bảng tính có các loại biểu đồ quen thuộc như cột, đường và phân tán; Tableau còn có các dạng phục vụ bản đồ, phân phối, tiến độ và so sánh. Tên biểu đồ không tự quyết định chất lượng: dữ liệu và thông điệp cần truyền đạt mới là điểm xuất phát.

## 2. Mục tiêu học tập
- [ ] Liệt kê và so sánh các loại biểu đồ phổ biến trong bảng tính.
- [ ] Giải thích mục đích của các loại biểu đồ có trong Tableau.
- [ ] Chọn biểu đồ phù hợp với kiểu dữ liệu và câu hỏi phân tích.
- [ ] Mô tả các bước tạo biểu đồ trong Google Sheets và Microsoft Excel.

## 3. Kiến thức cần chuẩn bị
Nên biết cách đặt câu hỏi phân tích, đọc bảng dữ liệu và phân biệt dữ liệu danh mục với dữ liệu số. Bạn cũng nên nhớ rằng biểu đồ là cách thể hiện dữ liệu trực quan; loại biểu đồ cần phục vụ một mục đích cụ thể như so sánh danh mục, theo dõi thay đổi theo thời gian hoặc quan sát mối quan hệ giữa hai đại lượng.

## 4. Thử đoán trước
1. Nếu muốn so sánh doanh số giữa nhiều cửa hàng, bạn sẽ chọn cột hay đường? Vì sao?
2. Nếu mỗi hàng là một quốc gia và dữ liệu có tọa độ địa lý, dạng bản đồ nào có thể hữu ích?
3. Biểu đồ tròn có phù hợp khi cần so sánh nhiều danh mục gần bằng nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Biểu đồ thường dùng trong bảng tính
**Column chart** (biểu đồ cột) dùng các cột đứng để biểu diễn giá trị của các danh mục, phù hợp khi cần so sánh nhiều nhóm. Biến thể có thể là cột nhóm để đặt các chuỗi cạnh nhau hoặc cột chồng để thể hiện thành phần trong tổng của từng nhóm.

**Line chart** (biểu đồ đường) nối các điểm dữ liệu bằng đường liên tục, thường dùng để theo dõi xu hướng theo thời gian. Có thể dùng đường đơn hoặc đường chồng khi muốn thể hiện nhiều chuỗi; đường chồng cần được đọc cẩn thận vì tổng tích lũy có thể làm khó so sánh từng chuỗi.

**Pie chart** (biểu đồ tròn) chia hình tròn thành các phần, mỗi phần biểu diễn tỷ lệ so với tổng thể. Nó phù hợp khi các phần tạo thành một tổng và số phần không quá nhiều. Biến thể được nêu là biểu đồ tròn có các phần không đều.

**Horizontal bar chart** (biểu đồ thanh ngang) thể hiện giá trị bằng thanh nằm ngang. Nó phục vụ mục đích tương tự biểu đồ cột khi so sánh danh mục, và nhãn dài thường dễ đọc hơn. Biến thể nguồn nêu là thanh ngang nhóm.

**Area chart** (biểu đồ diện tích) dùng các điểm của biến đang thay đổi, nối bằng đường liên tục và tô phần diện tích bên dưới. Nó cho thấy biến đổi qua các danh mục, thường là thời gian; diện tích chồng có thể thể hiện nhiều chuỗi nhưng dễ che khuất chuỗi phía sau.

**Scatter plot** (biểu đồ phân tán) đặt các điểm theo hai giá trị số x và y để quan sát mối quan hệ giữa chúng. Mỗi điểm thường là một quan sát. Mẫu hình có thể gợi ý mối liên hệ, nhưng tự nó không chứng minh quan hệ nhân quả.

**Combo chart** (biểu đồ kết hợp) ghép từ hai loại biểu đồ trở lên, chẳng hạn cột và đường, để thể hiện các chuỗi hoặc phép đo khác nhau. Cần bảo đảm loại biểu đồ và trục được đọc rõ, nhất là khi các chuỗi có thang đo khác nhau.

### 5.2. Biểu đồ và dạng xem trong Tableau
**Highlight table** (bảng tô sáng) là bảng có định dạng màu để nhấn mạnh giá trị, thường qua định dạng có điều kiện. **Heat map** (bản đồ nhiệt) dùng màu sắc để biểu diễn cường độ dữ liệu; đậm nhạt giúp nhận ra vùng có giá trị cao hoặc thấp.

**Density map** (bản đồ mật độ) biểu diễn mức độ tập trung của các điểm trên bản đồ; màu sắc thể hiện số lượng hoặc tần suất điểm trong một khu vực. Ví dụ, có thể dùng để xem nơi dân cư tập trung. **Symbol map** (bản đồ ký hiệu) đặt dấu tại kinh độ và vĩ độ xác định. **Filled map** (bản đồ tô vùng) tô màu các khu vực địa lý theo phép đo hoặc chiều dữ liệu.

**Gantt chart** (biểu đồ Gantt) thể hiện thời lượng của sự kiện hoặc hoạt động trên trục thời gian. **Box plot** (biểu đồ hộp) trình bày phân phối các giá trị theo một trục; hình dạng cho phép quan sát vị trí và độ phân tán của dữ liệu.

**Bullet graph** (biểu đồ đạn) là biểu đồ thanh ngang tiến về một giá trị mục tiêu, hữu ích khi so sánh kết quả với mục tiêu. **Circle view** (dạng xem hình tròn) dùng các vòng tròn để thể hiện sức mạnh so sánh trong dữ liệu. **Packed bubble chart** (biểu đồ bong bóng đóng cụm) hiển thị dữ liệu thành các hình tròn được xếp thành cụm; kích thước tương đối của bong bóng có thể so sánh giá trị số. Trong bảng tính, khái niệm **bubble chart** (biểu đồ bong bóng) cũng chỉ cách biểu diễn điểm dữ liệu bằng bong bóng, so sánh giá trị số qua kích thước tương đối.

**Distribution graph** (biểu đồ phân phối) thể hiện tần suất của các kết quả khác nhau trong một mẫu. **Gauge chart** (biểu đồ đồng hồ) cho thấy một kết quả đơn lẻ nằm ở đâu trong một dải giá trị tiến dần. **Donut chart** (biểu đồ vành khuyên) dùng các phần của một vòng để biểu diễn những giá trị cộng lại thành tổng thể.

**Diverging color palette** (bảng màu phân kỳ) dùng hai sắc màu khác nhau cho hai dải giá trị, còn cường độ màu thể hiện độ lớn. Đây là khái niệm về màu, không phải một loại biểu đồ độc lập.

| Loại biểu đồ | Dùng khi | Ví dụ ngắn |
|---|---|---|
| Cột nhóm hoặc cột chồng | So sánh danh mục hoặc thành phần trong nhóm | So sánh số đơn hàng theo cửa hàng |
| Đường đơn hoặc đường chồng | Theo dõi thay đổi theo thời gian | Xem lượng truy cập theo tháng |
| Tròn | Thể hiện phần trong một tổng | Tỷ trọng các nhóm sản phẩm |
| Thanh ngang nhóm | So sánh danh mục, nhất là nhãn dài | Xếp cạnh nhau mức tồn của từng kho |
| Diện tích chồng | Theo dõi biến động và phần đóng góp qua thời gian | Xem cơ cấu lượt truy cập qua các kỳ |
| Phân tán | Quan sát quan hệ giữa hai biến số | So sánh thời gian học với điểm bài tập |
| Kết hợp cột và đường | Thể hiện hai phép đo hoặc chuỗi khác dạng | Cột là số đơn, đường là thời gian xử lý |
| Highlight table | Đọc số theo hàng cột và nhận ra điểm nổi bật | Màu nhấn ô có lượng tồn thấp |
| Heat map | So sánh cường độ giữa các ô hoặc vùng | Màu biểu diễn mức hoạt động theo giờ |
| Density map | Xem nơi có nhiều điểm tập trung | Vùng có nhiều địa chỉ giao hàng |
| Gantt | Theo dõi thời lượng hoạt động | Các giai đoạn của một dự án |
| Symbol map | Đặt dấu theo tọa độ | Vị trí các điểm dịch vụ |
| Filled map | So sánh phép đo theo vùng địa lý | Tô màu khu vực theo mức tiêu thụ |
| Circle view | So sánh sức mạnh dữ liệu bằng hình tròn | Nhìn mức độ nổi bật của từng nhóm |
| Box plot | Xem phân phối giá trị | So sánh độ phân tán thời gian giao hàng |
| Bullet graph | So kết quả với mục tiêu | Thanh tiến độ doanh thu so với chỉ tiêu |
| Packed bubble chart | So sánh giá trị qua kích thước bong bóng | Cụm bong bóng biểu diễn quy mô danh mục |

### 5.3. Quy trình chọn biểu đồ

```mermaid
flowchart TD
    A["Xác định câu hỏi"] --> B["So sánh danh mục"]
    A --> C["Theo dõi thời gian"]
    A --> D["Quan sát hai biến số"]
    A --> E["Xem vị trí hoặc phân phối"]
    B --> F["Cột hoặc thanh ngang"]
    C --> G["Đường hoặc diện tích"]
    D --> H["Phân tán"]
    E --> I["Bản đồ hoặc biểu đồ hộp"]
```

## 6. Giải thích chi tiết
Hãy bắt đầu bằng câu hỏi, rồi xét kiểu dữ liệu và cách so sánh. Danh mục thường hợp với cột hoặc thanh ngang. Chuỗi thời gian thường hợp với đường. Hai biến số có thể dùng biểu đồ phân tán. Dữ liệu địa lý có thể dùng bản đồ ký hiệu, bản đồ tô vùng hoặc bản đồ mật độ, tùy dữ liệu là điểm, vùng hay cụm điểm.

Biểu đồ tròn nhấn mạnh tỷ lệ thành phần trong một tổng. Khi có nhiều lát hoặc các lát gần nhau, người xem khó so sánh chính xác; hãy cân nhắc cột hoặc thanh ngang. Biểu đồ diện tích nhấn mạnh quy mô và phần tích lũy. Khi chồng nhiều chuỗi, các lớp phía trên không cùng xuất phát từ một đường cơ sở, vì vậy so sánh từng lớp có thể khó.

> [!TIP] Chọn theo câu hỏi
> Viết câu hỏi phân tích thành một câu ngắn trước khi chọn biểu đồ. “Nhóm nào lớn nhất?” gợi ý so sánh danh mục; “thay đổi thế nào qua thời gian?” gợi ý đường hoặc diện tích.

> [!WARNING] Đọc màu và kích thước
> Trong bản đồ nhiệt, mật độ và bảng tô sáng, màu phải có chú giải rõ. Với biểu đồ bong bóng, kích thước hình tròn có thể khiến khác biệt trông lớn hơn hoặc nhỏ hơn dự định; người xem nên biết kích thước đang biểu diễn giá trị gì.

> [!NOTE] Địa lý và phân phối
> Bản đồ ký hiệu cần vị trí tọa độ; bản đồ tô vùng gắn số liệu với khu vực; bản đồ mật độ nhấn mạnh mức tập trung điểm. Biểu đồ hộp tập trung vào phân phối giá trị, không thay thế bản đồ hay biểu đồ xu hướng.

Trong Google Sheets, chọn vùng dữ liệu rồi chọn **Insert > Chart** để tạo biểu đồ và tùy chỉnh. Trong Microsoft Excel, chọn dữ liệu, mở **Insert** và chọn loại biểu đồ; **Recommended Charts** đưa ra gợi ý để xem xét. Các đề xuất là điểm bắt đầu, không thay cho việc kiểm tra biểu đồ có trả lời đúng câu hỏi hay không.

## 7. Ví dụ minh họa
Giả sử một nhóm theo dõi số đơn hàng của ba cửa hàng trong các tháng. Đây là dữ liệu minh họa giả định, không phải số liệu thực.

1. Nhóm muốn biết cửa hàng nào có nhiều đơn hơn trong tháng gần nhất. Đây là so sánh danh mục, nên chọn biểu đồ cột nhóm hoặc thanh ngang nhóm.
2. Nhóm muốn biết số đơn của từng cửa hàng tăng hay giảm qua các tháng. Đây là biến động theo thời gian; có thể dùng biểu đồ đường đơn cho từng cửa hàng.
3. Nhóm muốn xem hai biến số, chẳng hạn số đơn và thời gian xử lý trung bình của từng cửa hàng. Biểu đồ phân tán giúp kiểm tra liệu các điểm có xu hướng đi cùng nhau không.
4. Nếu cần cho thấy số đơn và mục tiêu của một cửa hàng, bullet graph có thể đặt kết quả trên một thanh hướng đến mục tiêu. Cần đặt nhãn rõ để người đọc phân biệt giá trị thực với mục tiêu.

Lý do chọn biểu đồ thay đổi theo câu hỏi dù dữ liệu có thể lấy từ cùng một bảng. Không có một loại biểu đồ tối ưu cho mọi cách đọc.

## 8. Thực hành
Bạn có bảng theo dõi tên khu vực, tháng, số yêu cầu hỗ trợ và tọa độ của từng điểm dịch vụ. Chọn biểu đồ cho ba câu hỏi: khu vực nào có nhiều yêu cầu nhất; số yêu cầu thay đổi ra sao qua các tháng; điểm dịch vụ tập trung ở đâu. Sau đó mô tả cách tạo một biểu đồ trong Sheets hoặc Excel.

- [ ] Ghép mỗi câu hỏi với một loại biểu đồ và nêu lý do.
- [ ] Phân biệt dữ liệu theo khu vực với dữ liệu theo tọa độ điểm.
- [ ] Nêu thao tác tạo biểu đồ trong một ứng dụng bảng tính.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- So sánh số yêu cầu giữa khu vực: cột hoặc thanh ngang.
- Theo dõi thay đổi qua các tháng: đường; mỗi chuỗi khu vực cần được phân biệt rõ.
- Xem điểm dịch vụ tập trung ở đâu: bản đồ mật độ nếu câu hỏi là về cụm điểm; bản đồ ký hiệu nếu cần thấy từng vị trí.
- Trong Google Sheets, chọn vùng dữ liệu rồi chọn Insert > Chart. Trong Excel, chọn dữ liệu, mở Insert và chọn biểu đồ phù hợp; có thể xem Recommended Charts.

</details>

## 9. Những lỗi thường gặp
- **Nhầm biểu đồ cột với biểu đồ đường** — cột thường so sánh danh mục; đường thường nhấn mạnh xu hướng liên tục theo thời gian.
- **Nhầm biểu đồ tròn với biểu đồ diện tích** — tròn biểu diễn phần của một tổng; diện tích cho thấy thay đổi qua các danh mục bằng vùng tô dưới đường.
- **Nhầm bản đồ ký hiệu với bản đồ tô vùng** — ký hiệu đặt dấu tại tọa độ; tô vùng gắn màu với khu vực địa lý.
- **Nhầm bản đồ nhiệt với bản đồ mật độ** — bản đồ nhiệt mã hóa cường độ bằng màu trên các ô hoặc vùng; bản đồ mật độ dùng màu để cho thấy sự tập trung của các điểm trên bản đồ.

## 10. Giải thích bằng lời của bạn
1. Khi nào bạn sẽ dùng cột thay vì đường?
2. Dữ liệu nào phù hợp với biểu đồ phân tán?
3. Bản đồ ký hiệu, bản đồ tô vùng và bản đồ mật độ khác nhau ra sao?
4. Bạn sẽ kiểm tra điều gì sau khi Sheets hoặc Excel đề xuất một biểu đồ?

## 11. Câu hỏi ôn tập

### Câu 1
Bạn cần so sánh số đơn hàng giữa nhiều cửa hàng trong cùng một tháng. Loại nào phù hợp nhất?

A. Biểu đồ cột  
B. Biểu đồ đường  
C. Biểu đồ diện tích  
D. Biểu đồ phân tán  

**Đáp án:** A. **Giải thích:** Cột so sánh danh mục. Đường và diện tích thường nhấn mạnh biến động theo chuỗi; phân tán biểu diễn quan hệ giữa hai biến số.

### Câu 2
Bạn muốn theo dõi lượng truy cập thay đổi qua các tháng. Chọn biểu đồ phù hợp nhất.

A. Biểu đồ tròn  
B. Biểu đồ đường  
C. Biểu đồ hộp  
D. Biểu đồ bong bóng đóng cụm  

**Đáp án:** B. **Giải thích:** Đường nối các điểm theo thời gian để thể hiện xu hướng. Các lựa chọn còn lại phục vụ tỷ lệ, phân phối hoặc so sánh bằng hình tròn.

### Câu 3
Một bảng dữ liệu chứa kinh độ, vĩ độ của từng điểm dịch vụ. Dạng nào đặt dấu tại các tọa độ đó?

A. Bản đồ tô vùng  
B. Bản đồ mật độ  
C. Bản đồ ký hiệu  
D. Bảng tô sáng  

**Đáp án:** C. **Giải thích:** Bản đồ ký hiệu đặt dấu tại kinh độ và vĩ độ. Bản đồ tô vùng gắn phép đo với khu vực; bản đồ mật độ nhấn mạnh cụm điểm; bảng tô sáng không phải bản đồ.

### Câu 4
Bạn muốn biểu diễn kết quả thực tế trên một thanh ngang tiến về giá trị mục tiêu. Chọn dạng phù hợp nhất.

A. Biểu đồ tròn  
B. Biểu đồ diện tích  
C. Bản đồ ký hiệu  
D. Bullet graph  

**Đáp án:** D. **Giải thích:** Bullet graph so sánh phép đo với giá trị mục tiêu bằng biểu đồ thanh ngang. Các lựa chọn khác không được thiết kế cho mục đích này.

### Câu 5
Bạn muốn xem hai giá trị số của từng quan sát có xu hướng liên hệ với nhau không. (Chọn một.)

A. Biểu đồ phân tán  
B. Biểu đồ tròn  
C. Biểu đồ Gantt  
D. Bản đồ tô vùng  

**Đáp án:** A. **Giải thích:** Biểu đồ phân tán đặt từng quan sát theo hai trục số để thấy mẫu hình. Các dạng còn lại lần lượt phục vụ tỷ lệ, thời lượng hoặc dữ liệu theo vùng.

### Câu 6
Chọn tất cả mô tả đúng về biểu đồ trong Tableau. (Chọn nhiều.)

A. Biểu đồ Gantt thể hiện thời lượng hoạt động trên trục thời gian.  
B. Bản đồ tô vùng đặt một dấu tại mỗi cặp kinh độ và vĩ độ.  
C. Biểu đồ hộp trình bày phân phối các giá trị.  
D. Bản đồ mật độ dùng màu để thể hiện mức tập trung của điểm trên khu vực bản đồ.  

**Đáp án:** A, C, D. **Giải thích:** Gantt thể hiện thời lượng; biểu đồ hộp thể hiện phân phối; bản đồ mật độ biểu diễn mức tập trung. Đặt dấu tại tọa độ là mô tả bản đồ ký hiệu, không phải bản đồ tô vùng.

### Câu 7
Biểu đồ phân tán cho thấy hai biến có liên hệ, điều đó tự nó chứng minh biến này gây ra biến kia. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu đồ có thể cho thấy mối liên hệ hoặc mẫu hình, nhưng không tự chứng minh quan hệ nhân quả.

### Câu 8
Mô tả cách tạo biểu đồ trong Google Sheets hoặc Microsoft Excel, đồng thời nêu một điều cần kiểm tra sau khi biểu đồ được tạo.

**Đáp án:** Trong Google Sheets, chọn vùng dữ liệu rồi chọn Insert > Chart; trong Excel, chọn dữ liệu, mở Insert và chọn loại biểu đồ, có thể xem Recommended Charts. Sau đó kiểm tra xem biểu đồ có trả lời đúng câu hỏi và nhãn có dễ đọc không.

## 12. Tóm tắt kiến thức
- Cột và thanh ngang phù hợp để so sánh danh mục; đường và diện tích giúp theo dõi thay đổi.
- Biểu đồ tròn thể hiện tỷ lệ thành phần; phân tán thể hiện mối quan hệ giữa hai biến số.
- Tableau có các dạng dành cho bản đồ, phân phối, thời lượng, mục tiêu và so sánh.
- Bản đồ ký hiệu, tô vùng và mật độ trả lời những câu hỏi địa lý khác nhau.
- Sheets tạo biểu đồ qua Insert > Chart; Excel có Insert và Recommended Charts.
- Luôn chọn biểu đồ theo câu hỏi, kiểu dữ liệu và khả năng đọc.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Học tiếp [Thực hành Tableau Public (1): bản đồ điểm hạnh phúc thế giới](./03-thuc-hanh-tableau-public-ban-do-diem-hanh-phuc.md) để áp dụng lựa chọn biểu đồ vào một bản đồ dữ liệu thực hành.
