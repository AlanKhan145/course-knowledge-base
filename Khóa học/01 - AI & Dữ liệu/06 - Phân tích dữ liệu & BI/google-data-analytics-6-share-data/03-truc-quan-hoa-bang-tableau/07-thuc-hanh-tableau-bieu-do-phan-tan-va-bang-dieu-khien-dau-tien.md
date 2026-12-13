---
id: "gda-share--21"
title: "Thực hành Tableau (3): biểu đồ phân tán, đường xu hướng và bảng điều khiển đầu tiên"
description: "Tạo biểu đồ phân tán theo năm, thêm đường xu hướng và ghép các góc nhìn thành bảng điều khiển Tableau."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "dashboard"]
objectives:
  - "Tạo biểu đồ phân tán trong Tableau bằng cách đặt chỉ số lên Rows và Columns, rồi phân biệt điểm theo quốc gia."
  - "Thêm đường xu hướng và diễn giải riêng độ dốc với mức độ các điểm bám sát đường."
  - "Nhân bản worksheet, thay chỉ số, đổi tên tab và thử các góc nhìn khác."
  - "Tạo Dashboard bằng cách sắp xếp biểu đồ và thêm bảng dữ liệu kèm theo."
prerequisites:
  - "Nguyên tắc thiết kế và các lỗi cần tránh khi trực quan hóa dữ liệu"
assessment: true
---

# Thực hành Tableau (3): biểu đồ phân tán, đường xu hướng và bảng điều khiển đầu tiên

> [!SUMMARY] Tóm tắt nhanh
> Bạn sẽ xây dựng các biểu đồ phân tán trong Tableau để xem điểm hạnh phúc liên hệ thế nào với một số chỉ số kinh tế và xã hội. Sau đó, bạn ghép các biểu đồ cùng bảng dữ liệu vào Dashboard để người xem đối chiếu nhiều góc nhìn.

## 1. Tổng quan

Các biểu đồ phân tán giúp ta quan sát mối liên hệ giữa hai chỉ số định lượng. Trong Tableau, mỗi quốc gia có thể trở thành một điểm, còn đường xu hướng giúp tóm lược chiều hướng chung của các điểm. Bài này áp dụng những nguyên tắc chọn và thiết kế biểu đồ đã học vào một quy trình thao tác cụ thể. Cuối cùng, ta gom các góc nhìn vào một bảng điều khiển đầu tiên.

## 2. Mục tiêu học tập

- [ ] Tạo biểu đồ phân tán bằng cách đặt chỉ số lên Rows và Columns, rồi phân biệt điểm theo quốc gia.
- [ ] Thêm đường xu hướng và phân biệt độ dốc với mức độ các điểm bám sát đường.
- [ ] Nhân bản worksheet, thay chỉ số và đổi tên tab để so sánh các góc nhìn.
- [ ] Tạo Dashboard bằng cách sắp xếp biểu đồ và thêm bảng dữ liệu kèm theo.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Nguyên tắc thiết kế và các lỗi cần tránh khi trực quan hóa dữ liệu](./06-nguyen-tac-thiet-ke-va-loi-can-tranh-khi-truc-quan-hoa.md). Hai ý cần nhớ: chọn dấu hiệu trực quan phù hợp với câu hỏi; và không diễn giải mối liên hệ quan sát được thành quan hệ nhân quả.

## 4. Thử đoán trước

1. Nếu mỗi quốc gia là một điểm, cần đưa trường nào vào Detail để Tableau phân biệt các điểm?
2. Độ dốc lớn của đường xu hướng có tự nó cho biết các điểm bám sát đường hay không?
3. Vì sao nên đặt nhiều biểu đồ có liên quan trong cùng một Dashboard?

## 5. Kiến thức cốt lõi

### 5.1. Worksheet và biểu đồ phân tán

**Worksheet** (trang tính) là nơi tạo một trực quan hóa riêng. Để bắt đầu, chọn lệnh tạo worksheet mới. Đặt **happiness score** (điểm hạnh phúc) lên Rows và **economy GDP per capita** (GDP bình quân đầu người của nền kinh tế) lên Columns. Trục dọc sẽ biểu diễn điểm hạnh phúc, trục ngang biểu diễn chỉ số kinh tế.

Một biểu đồ phân tán cần quan sát các cặp giá trị. Kéo **country** (quốc gia) vào **Detail** (chi tiết) để mỗi quốc gia được thể hiện thành một điểm riêng thay vì gộp các quốc gia thành một dấu duy nhất. Lọc trường **year** (năm) và chọn 2016 để giới hạn góc nhìn ở năm đó.

### 5.2. Đường xu hướng và cách đọc

**Trend line** (đường xu hướng) là đường mô hình hóa xu hướng chung giữa hai biến trong biểu đồ. Đường đi lên gợi ý rằng các giá trị lớn hơn ở trục ngang thường đi cùng các giá trị lớn hơn ở trục dọc; đường đi xuống gợi ý chiều ngược lại. Đây là mô tả mối liên hệ trong dữ liệu đã chọn.

Cần tách hai khái niệm. Độ dốc cho biết điểm hạnh phúc thay đổi nhiều hay ít theo mỗi đơn vị của chỉ số trên trục ngang. Mức độ các điểm nằm gần đường cho biết mối liên hệ có được thể hiện nhất quán, rõ ràng hay không. Vì vậy, đường dốc nhất không mặc nhiên là mối liên hệ mạnh nhất.

### 5.3. Nhân bản để so sánh

Khi đã có worksheet kinh tế, nhân bản worksheet đó để giữ lại cách lọc năm và cấu trúc biểu đồ. Trong bản sao, thay **economy GDP per capita** bằng **family** (chỉ số gia đình) trên Columns. Đổi tên tab gốc thành **economy**, tab mới thành **family**. Cách này giúp so sánh các chỉ số trên cùng một thước đo điểm hạnh phúc.

Có thể lặp lại quy trình với các chỉ số khác có trong bộ dữ liệu. Mỗi lần thay biến trên trục ngang, hãy kiểm tra tên trường, đơn vị và cách tổng hợp của Tableau để bảo đảm so sánh có ý nghĩa.

### 5.4. Dashboard kết hợp nhiều góc nhìn

**Dashboard** (bảng điều khiển) là không gian trình bày một hoặc nhiều trực quan hóa cùng lúc. Kéo các biểu đồ đã tạo vào Dashboard, sắp xếp chúng sao cho người xem có thể đối chiếu. Thêm một bảng dữ liệu kèm theo để người xem tra cứu giá trị cụ thể bên cạnh hình dạng tổng quát của các biểu đồ.

```mermaid
flowchart LR
A["Dữ liệu"] --> B["Worksheet mới"]
B --> C["Lọc năm 2016"]
C --> D["Đặt chỉ số lên trục"]
D --> E["Thêm quốc gia vào Detail"]
E --> F["Thêm đường xu hướng"]
F --> G["Nhân bản và đổi chỉ số"]
G --> H["Dashboard và bảng kèm theo"]
```

## 6. Giải thích chi tiết

### Đường xu hướng không phải kết luận nhân quả

Một đường xu hướng tóm tắt mối liên hệ quan sát được trong tập dữ liệu. Nó không cho biết chỉ số kinh tế hay gia đình gây ra thay đổi điểm hạnh phúc. Có thể còn nhiều yếu tố khác chưa được đưa vào biểu đồ, và dữ liệu quan sát không tự loại trừ các cách giải thích khác.

Khi xem các biểu đồ economy và family, hãy hỏi: đường đi theo chiều nào; các điểm phân tán quanh đường ra sao; có điểm nào khác biệt rõ rệt; và phạm vi dữ liệu có đủ để hỗ trợ nhận xét không. Đừng chỉ xếp hạng độ dốc rồi gọi đường dốc nhất là mối liên hệ mạnh nhất.

> [!WARNING] Cẩn trọng
> Không dùng độ dốc đơn lẻ để so sánh độ mạnh của hai mối liên hệ, nhất là khi hai chỉ số có đơn vị hoặc thang đo khác nhau. Độ dốc phụ thuộc vào đơn vị đo.

### Lọc dữ liệu giúp câu hỏi rõ hơn

Lọc năm 2016 tạo ra phạm vi so sánh nhất quán cho bài thực hành. Kết quả khi đó chỉ mô tả dữ liệu của năm được chọn, không đại diện mặc nhiên cho mọi năm. Nếu bỏ bộ lọc, các điểm từ nhiều năm có thể bị trộn lẫn và che khuất khác biệt theo thời gian.

> [!TIP] Mẹo
> Đặt tên tab theo chỉ số trên trục ngang như economy và family. Người xem dễ hiểu mỗi worksheet đang so sánh điều gì khi chúng xuất hiện cạnh nhau trong Dashboard.

### Dashboard cần hỗ trợ đối chiếu

Đưa biểu đồ vào Dashboard không chỉ là thao tác sắp xếp. Hãy đặt những góc nhìn cần so sánh gần nhau, dùng kích thước đủ để đọc điểm và nhãn, đồng thời thêm bảng khi người xem cần giá trị cụ thể. Nếu bảng và biểu đồ kể hai câu chuyện khó đối chiếu, hãy kiểm tra lại trường, bộ lọc và phạm vi dữ liệu đang dùng.

> [!NOTE] Phạm vi đọc
> Bài thực hành lọc năm 2016 và dùng điểm hạnh phúc làm chỉ số trên Rows. Kết quả chỉ nên được mô tả trong phạm vi các trường và dữ liệu đang hiển thị.

## 7. Ví dụ minh họa

Giả sử bạn muốn so sánh điểm hạnh phúc với chỉ số kinh tế và gia đình trong dữ liệu có sẵn. Ta không cần đặt thêm con số nào; mục tiêu là thiết lập biểu đồ đúng và đọc nó thận trọng.

1. Tạo worksheet mới để có một trang làm việc riêng.
2. Kéo **year** vào bộ lọc và chọn 2016. Như vậy, mỗi điểm trong biểu đồ thuộc cùng một năm.
3. Đặt **happiness score** lên Rows và **economy GDP per capita** lên Columns. Hai trục giờ biểu diễn hai chỉ số cần so sánh.
4. Kéo **country** vào Detail để mỗi quốc gia được thể hiện thành một dấu riêng.
5. Thêm đường xu hướng. Quan sát chiều đường và xem các điểm nằm gần hay xa đường, thay vì chỉ để ý đường dốc đến đâu.
6. Nhân bản worksheet. Trên bản sao, thay economy GDP per capita bằng **family**; đổi tên tab lần lượt thành economy và family.
7. Tạo Dashboard, kéo cả hai biểu đồ vào và sắp xếp chúng cạnh nhau. Thêm bảng dữ liệu kèm theo để người xem có thể xem giá trị cụ thể.

Lời giải cho cách diễn giải: nếu đường của một biểu đồ dốc hơn, điều đó cho thấy điểm hạnh phúc thay đổi nhiều hơn theo mỗi đơn vị của chỉ số trên trục ngang ở cách đo đang dùng. Để đánh giá mức độ rõ của mối liên hệ, cần xem độ phân tán của các điểm quanh đường. Dù hình dạng ra sao, biểu đồ chỉ cho thấy tương quan, không chứng minh nguyên nhân.

## 8. Thực hành

Tạo hai biểu đồ cho năm 2016: một biểu đồ so sánh happiness score với economy GDP per capita, biểu đồ còn lại so sánh happiness score với family. Đưa cả hai vào một Dashboard và thêm bảng dữ liệu kèm theo.

- [ ] Tạo worksheet mới và lọc year bằng 2016.
- [ ] Đặt happiness score lên Rows và economy GDP per capita lên Columns.
- [ ] Đưa country vào Detail và thêm đường xu hướng.
- [ ] Nhân bản worksheet, thay trường trên Columns bằng family.
- [ ] Đổi tên hai tab thành economy và family.
- [ ] Tạo Dashboard, sắp xếp hai biểu đồ và thêm bảng dữ liệu.
- [ ] Viết một nhận xét về chiều xu hướng, mức độ các điểm bám đường và giới hạn nhân quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lời giải đạt yêu cầu khi cả hai biểu đồ đều lọc đúng năm 2016, có country trong Detail và đặt happiness score trên Rows. Biểu đồ đầu dùng economy GDP per capita trên Columns, biểu đồ thứ hai dùng family. Hai tab được đặt tên economy và family, rồi được đặt trong cùng Dashboard cùng một bảng dữ liệu. Nhận xét cần phân biệt độ dốc với độ phân tán của điểm và không kết luận quan hệ nhân quả.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ dốc với độ mạnh của mối liên hệ** — độ dốc biểu thị mức thay đổi theo đơn vị trục ngang; độ phân tán quanh đường cho biết mức độ nhất quán của các điểm.
- **Nhầm xu hướng với nguyên nhân** — đường xu hướng cho thấy mối liên hệ trong dữ liệu, không chứng minh một chỉ số gây ra chỉ số kia.
- **Nhầm nhiều điểm với nhiều năm** — country trong Detail phân biệt quốc gia; bộ lọc year chọn phạm vi năm đang xem.
- **Nhầm worksheet với Dashboard** — worksheet thường chứa một trực quan hóa; Dashboard ghép nhiều góc nhìn để đọc cùng nhau.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần đưa country vào Detail khi tạo biểu đồ phân tán?
2. Độ dốc của đường xu hướng cho biết điều gì, và điều gì cần xem thêm để đánh giá độ rõ của mối liên hệ?
3. Việc lọc year bằng 2016 làm thay đổi phạm vi diễn giải ra sao?
4. Bảng dữ liệu kèm theo bổ sung điều gì cho Dashboard có hai biểu đồ?

## 11. Câu hỏi ôn tập

### Câu 1

Để biểu đồ thể hiện điểm riêng cho từng quốc gia, nên kéo trường nào vào Detail?

A. country  
B. year  
C. happiness score  
D. economy GDP per capita  

**Đáp án:** A. **Giải thích:** country phân biệt dấu theo quốc gia. year dùng để lọc năm; hai trường chỉ số được đặt trên trục.

### Câu 2

Trong worksheet economy, happiness score và economy GDP per capita lần lượt được đặt ở đâu?

A. Cả hai vào Detail  
B. happiness score vào Rows, economy GDP per capita vào Columns  
C. happiness score vào Columns, economy GDP per capita vào Rows  
D. Cả hai vào bộ lọc  

**Đáp án:** B. **Giải thích:** cấu hình này đặt điểm hạnh phúc trên trục dọc và chỉ số kinh tế trên trục ngang.

### Câu 3

Sau khi nhân bản worksheet economy, muốn tạo góc nhìn family thì cần làm gì?

A. Xóa bộ lọc năm và bỏ country khỏi Detail  
B. Chuyển happiness score từ Rows sang Columns  
C. Thay economy GDP per capita bằng family trên Columns  
D. Chỉ đổi tên tab mà không thay trường  

**Đáp án:** C. **Giải thích:** giữ cấu trúc so sánh, thay chỉ số trên trục ngang bằng family, rồi đổi tên tab phù hợp.

### Câu 4

Phát biểu nào đúng nhất về độ dốc và độ mạnh của mối liên hệ? (chọn một)

A. Đường càng dốc thì các điểm chắc chắn càng bám sát đường.  
B. Độ dốc lớn tự chứng minh quan hệ nhân quả.  
C. Độ dốc không phụ thuộc vào thang đo của trục.  
D. Độ dốc cho biết thay đổi theo đơn vị trục ngang; độ phân tán quanh đường cần được xem riêng.  

**Đáp án:** D. **Giải thích:** độ dốc và độ phân tán thể hiện hai điều khác nhau; không thể suy ra độ bám sát hoặc nhân quả chỉ từ độ dốc.

### Câu 5

Chọn tất cả phát biểu đúng về Dashboard.

A. Có thể đặt nhiều biểu đồ trong cùng một Dashboard.  
B. Dashboard chỉ dùng để thay đổi bộ lọc year.  
C. Có thể thêm bảng để người xem tra cứu dữ liệu cụ thể.  
D. Các biểu đồ trong Dashboard không cần liên quan đến nhau.  

**Đáp án:** A, C. **Giải thích:** Dashboard ghép các góc nhìn có ích cho cùng mục tiêu; bảng có thể bổ sung giá trị cụ thể. Nó không chỉ dành cho bộ lọc.

### Câu 6

Đúng hay sai: Nếu hai chỉ số có đường xu hướng cùng đi lên, có thể kết luận chỉ số trên trục ngang gây ra điểm hạnh phúc tăng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** tương quan không chứng minh nguyên nhân; đường xu hướng mô tả mối liên hệ quan sát được.

### Câu 7

Nêu ngắn gọn trình tự tạo hai biểu đồ economy và family rồi đưa chúng vào Dashboard.

**Đáp án:** Tạo worksheet, lọc year bằng 2016, đặt happiness score lên Rows và economy GDP per capita lên Columns, rồi đưa country vào Detail và thêm đường xu hướng. Nhân bản worksheet, thay trường trên Columns bằng family, đổi tên hai tab economy và family, sau đó kéo cả hai biểu đồ vào Dashboard và thêm bảng dữ liệu.

## 12. Tóm tắt kiến thức

- Biểu đồ phân tán đặt hai chỉ số trên hai trục; country trong Detail tạo dấu riêng cho từng quốc gia.
- Lọc year bằng 2016 giới hạn phân tích vào năm đó.
- Đường xu hướng tóm lược chiều liên hệ; độ dốc và mức độ điểm bám quanh đường là hai khía cạnh khác nhau.
- Nhân bản worksheet giúp giữ cấu trúc và thay chỉ số để so sánh economy với family.
- Dashboard ghép biểu đồ và bảng dữ liệu để người xem đối chiếu xu hướng với giá trị cụ thể.
- Tương quan không chứng minh quan hệ nhân quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Kết nối nhiều nguồn dữ liệu trong Tableau (tùy chọn)](./08-ket-noi-nhieu-nguon-du-lieu-trong-tableau.md) để tìm hiểu cách kết hợp dữ liệu từ nhiều nguồn trong Tableau.
