---
id: "gda-share--17"
title: "Thực hành Tableau Public (1): bản đồ điểm hạnh phúc thế giới"
description: "Tạo bản đồ điểm hạnh phúc trong Tableau Public, lọc theo năm và khu vực, rồi chia sẻ góc nhìn có giới hạn rõ ràng."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau-public", "ban-do"]
objectives:
  - "Liệt kê các bước tạo bản đồ điểm hạnh phúc từ workbook có sẵn trong Tableau Public."
  - "Giải thích vai trò của Country, Happiness Score, màu sắc, nhãn và bộ lọc."
  - "Vận dụng bộ lọc năm, khu vực và ngưỡng điểm để trả lời câu hỏi phân tích."
  - "Nhận diện giới hạn khi diễn giải bản đồ và chia sẻ workbook."
prerequisites:
  - "Các loại biểu đồ trong bảng tính và trong Tableau"
assessment: true
---

# Thực hành Tableau Public (1): bản đồ điểm hạnh phúc thế giới

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến workbook về hạnh phúc thế giới thành bản đồ có màu, nhãn và bộ lọc trong Tableau Public. Bản đồ giúp nhận ra phân bố theo địa lý, nhưng cần đọc đúng bộ lọc và không suy diễn nguyên nhân từ màu sắc.

## 1. Tổng quan

Trong Tableau, một tập dữ liệu có tên quốc gia và điểm số có thể được thể hiện trên bản đồ để người xem nhận ra mẫu hình theo khu vực. Bài thực hành này tiếp nối bài [Các loại biểu đồ trong bảng tính và trong Tableau](./02-cac-loai-bieu-do-trong-bang-tinh-va-tableau.md), chuyển từ khái niệm biểu đồ sang thao tác trong Tableau Public. Ta sẽ mở workbook “Just the Data - World Happiness”, tạo bản sao, rồi xây dựng bản đồ điểm hạnh phúc. Sau đó, ta giới hạn quan sát vào năm 2016 và châu Âu, thêm nhãn và lọc các quốc gia có điểm dưới 6.0. Mục tiêu là hiểu mỗi thao tác thay đổi điều gì trong hình ảnh và câu hỏi nào hình ảnh có thể trả lời.

## 2. Mục tiêu học tập

- [ ] Liệt kê các bước tạo bản đồ điểm hạnh phúc từ workbook có sẵn trong Tableau Public.
- [ ] Giải thích vai trò của Country, Happiness Score, màu sắc, nhãn và bộ lọc.
- [ ] Vận dụng bộ lọc năm, khu vực và ngưỡng điểm để trả lời câu hỏi phân tích.
- [ ] Nhận diện giới hạn khi diễn giải bản đồ và chia sẻ workbook.

## 3. Kiến thức cần chuẩn bị

Nên nắm các loại biểu đồ và cách Tableau ánh xạ trường dữ liệu vào hình ảnh trong [Các loại biểu đồ trong bảng tính và trong Tableau](./02-cac-loai-bieu-do-trong-bang-tinh-va-tableau.md).

Hai ý cần nhớ:

- Trường địa lý như tên quốc gia có thể giúp Tableau xác định vị trí trên bản đồ. Nếu địa danh không được nhận diện đúng, bản đồ có thể thiếu hoặc đặt sai vị trí.
- Điểm số là một đại lượng định lượng. Màu sắc có thể mã hóa giá trị điểm, còn bộ lọc giới hạn những hàng dữ liệu được hiển thị.

## 4. Thử đoán trước

1. Nếu chỉ đặt Country lên bản đồ mà chưa thêm Happiness Score, thông tin nào sẽ thiếu?
2. Khi lọc năm và khu vực, bản đồ trả lời câu hỏi về toàn thế giới hay chỉ về tập con đang hiển thị?
3. Vì sao màu sắc không đủ để biết chính xác điểm của từng quốc gia?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu với workbook có sẵn

**Tableau Public** là môi trường Tableau dùng để tạo và chia sẻ hình ảnh trực quan công khai. Trong bài này, ta đăng nhập vào Tableau Public, truy cập thư viện, lưu workbook “Just the Data - World Happiness” vào hồ sơ, rồi mở workbook đó. Lưu workbook từ thư viện tạo bản của workbook trong hồ sơ để ta có thể làm việc với nó.

Tạo một bản sao trước khi chỉnh sửa. Sau đó bắt đầu một worksheet mới. Worksheet là một trang làm việc riêng trong workbook; tạo trang mới giúp giữ nguyên góc nhìn ban đầu và tổ chức phần trực quan hóa mới độc lập.

### 5.2. Đặt trường địa lý và trường đo lường

Kéo **Country** (quốc gia) vào **Detail** (chi tiết) trên thẻ Marks. Tableau dùng trường quốc gia để tạo các dấu dữ liệu tại vị trí địa lý tương ứng. Khi các dấu được hiển thị theo vị trí, ta có bản đồ điểm hoặc bản đồ quốc gia tùy cách Tableau nhận diện và cấu hình trường.

Kéo **Happiness Score** (điểm hạnh phúc) vào **Color** (màu sắc). Lúc này giá trị điểm được ánh xạ thành màu. Mỗi quốc gia có thể được tô màu theo điểm tương ứng trong dữ liệu đã nạp.

### 5.3. Màu, nhãn và bộ lọc

Chọn bảng màu **Green-Blue Diverging** (bảng màu phân kỳ xanh lá–xanh dương). Bảng màu phân kỳ dùng hai phía màu để làm nổi bật vị trí tương đối của giá trị quanh điểm giữa hoặc dải màu được thiết lập. Hãy xem thang màu trong worksheet để biết màu nào biểu thị giá trị thấp hay cao; đừng tự giả định chiều màu nếu chưa kiểm tra thang.

Kéo Happiness Score vào **Label** (nhãn) để hiện điểm trên dấu dữ liệu. Màu giúp so sánh nhanh, còn nhãn hỗ trợ đọc giá trị cụ thể. Khi bản đồ dày, nhãn có thể chồng lấn; chỉ giữ chúng khi dễ đọc.

Dùng bộ lọc năm để chọn 2016 và bộ lọc địa lý để thu hẹp phạm vi vào châu Âu. Tiếp đó thêm bộ lọc Happiness Score để chỉ hiển thị quốc gia có điểm dưới 6.0. Điều kiện “dưới 6.0” là điều kiện nghiêm ngặt: giá trị đúng 6.0 không thuộc tập kết quả. Hãy phân biệt bộ lọc giới hạn những dấu đang thấy với việc thay đổi chính giá trị gốc.

| Thành phần | Vai trò trong bản đồ | Câu hỏi người xem có thể trả lời |
|---|---|---|
| Country trên Detail | Xác định từng quốc gia là một dấu địa lý | Các quốc gia xuất hiện ở đâu? |
| Happiness Score trên Color | Mã hóa điểm bằng sắc độ | Điểm tương đối khác nhau ra sao? |
| Happiness Score trên Label | Hiện con số cạnh dấu | Điểm của dấu đang xem là bao nhiêu? |
| Bộ lọc năm và khu vực | Giới hạn tập dữ liệu đang hiển thị | Trong phạm vi chọn, mẫu hình nào xuất hiện? |
| Bộ lọc điểm dưới 6.0 | Chỉ giữ các hàng thỏa điều kiện | Quốc gia nào trong tập đang xét có điểm thấp hơn ngưỡng? |

Quy trình nhìn tổng quát:

```mermaid
flowchart LR
    A["Mở workbook"] --> B["Tạo bản sao"]
    B --> C["Tạo worksheet mới"]
    C --> D["Đặt Country lên Detail"]
    D --> E["Đặt Happiness Score lên Color"]
    E --> F["Chọn màu và thêm nhãn"]
    F --> G["Lọc năm, khu vực và điểm"]
    G --> H["Lưu và chia sẻ"]
```

## 6. Giải thích chi tiết

### Vì sao chọn bản đồ?

Bản đồ phù hợp khi câu hỏi có thành phần địa lý, chẳng hạn “các điểm trong khu vực đã chọn phân bố thế nào giữa các quốc gia?”. Nó làm vị trí địa lý thành cấu trúc trực quan chính. Nhưng bản đồ không phải lựa chọn tốt nhất cho mọi so sánh. Diện tích quốc gia, hình dạng và vị trí có thể thu hút chú ý dù không liên quan đến điểm số. Nếu cần xếp hạng chính xác, biểu đồ thanh thường dễ so sánh hơn; mục đích ở đây là xem phân bố trên không gian địa lý.

### Đọc bảng màu phân kỳ

Màu phân kỳ thường hữu ích khi muốn người đọc nhận ra các giá trị nằm về hai phía của một điểm giữa. Trong Tableau, mở phần chỉnh màu để xác nhận thang, điểm giữa và chiều màu. Đừng khẳng định màu xanh lá luôn là thấp hay xanh dương luôn là cao nếu cấu hình chưa được kiểm tra. Một thang màu dễ hiểu cần có đủ tương phản và không khiến người xem nhầm rằng màu là nhóm địa lý.

> [!TIP] Kiểm tra thang màu
> Trước khi chia sẻ, nhìn vào chú giải màu và đọc thử một giá trị. Xác nhận đầu thấp, đầu cao và cách màu chuyển tiếp biểu đạt đúng ý định.

### Hiểu tác động của bộ lọc

Lọc năm 2016 và châu Âu biến câu hỏi rộng thành câu hỏi có phạm vi: trong phần dữ liệu năm 2016 thuộc châu Âu, dấu nào thỏa điều kiện điểm dưới 6.0? Nếu thêm bộ lọc điểm mà không để người xem thấy điều kiện đó, người xem có thể tưởng bản đồ mô tả mọi quốc gia. Hãy hiển thị các bộ lọc có liên quan hoặc nêu rõ phạm vi trong tiêu đề/phụ đề.

Bộ lọc không chứng minh vì sao điểm số khác nhau. Bản đồ mô tả những giá trị có trong dữ liệu sau khi lọc; nó không cho biết nguyên nhân của hạnh phúc hay tác động của một yếu tố nào đó.

> [!WARNING] Không suy diễn nguyên nhân
> Một quốc gia có màu khác quốc gia khác chỉ cho thấy hai giá trị được mã hóa khác nhau trong tập dữ liệu. Bản đồ không chứng minh điều gì gây ra chênh lệch đó.

Giao diện Tableau Public có thể thay đổi theo phiên bản. Tên tab, vị trí nút hoặc cách lưu có thể khác, nhưng logic thao tác vẫn là: mở bản làm việc, ánh xạ trường vào dấu, màu và nhãn, đặt bộ lọc, kiểm tra kết quả rồi lưu.

## 7. Ví dụ minh họa

Giả sử câu hỏi phân tích là: “Trong dữ liệu năm 2016 ở châu Âu, những quốc gia nào có điểm hạnh phúc dưới 6.0, và các điểm đó nằm ở đâu?”. Đây là một ví dụ minh họa về cách đặt câu hỏi; không gán điểm cụ thể cho bất kỳ quốc gia nào.

1. Đăng nhập Tableau Public, truy cập thư viện, lưu workbook “Just the Data - World Happiness” vào hồ sơ và mở nó. Lý do: bắt đầu từ workbook dữ liệu được chuẩn bị sẵn.
2. Tạo bản sao workbook, rồi mở worksheet mới. Lý do: bảo toàn bản ban đầu và có không gian làm bản đồ riêng.
3. Kéo Country vào Detail. Kiểm tra Tableau đặt các dấu vào vị trí quốc gia thay vì gom chúng thành một giá trị. Lý do: trường này cung cấp cấp độ địa lý của từng dấu.
4. Kéo Happiness Score vào Color, rồi chọn Green-Blue Diverging. Đọc chú giải để xác nhận giá trị thấp và cao được biểu diễn ra sao. Lý do: màu cho phép quét nhanh khác biệt tương đối.
5. Thêm bộ lọc năm và chọn 2016; thêm bộ lọc khu vực và giới hạn ở châu Âu. Lý do: hai điều kiện xác định phạm vi câu hỏi.
6. Kéo Happiness Score vào Label để hiển thị điểm. Thêm bộ lọc điểm và đặt điều kiện nhỏ hơn 6.0. Lý do: nhãn cho phép đọc giá trị; bộ lọc giữ các hàng dưới ngưỡng.
7. Kiểm tra tiêu đề, chú giải, nhãn và trạng thái bộ lọc; sau đó lưu và chia sẻ. Lý do: người xem cần biết bản đồ đang mô tả tập con nào.

Kết quả cần được mô tả là bản đồ các quốc gia thỏa điều kiện trong phạm vi đã chọn, không phải bản đồ toàn thế giới hay lời giải thích nguyên nhân điểm số.

## 8. Thực hành

Tự tạo worksheet theo câu hỏi: “Bản đồ các quốc gia có điểm hạnh phúc dưới 6.0 trong năm 2016 và khu vực châu Âu trông như thế nào?”

- [ ] Đăng nhập Tableau Public và lưu workbook “Just the Data - World Happiness” vào hồ sơ.
- [ ] Tạo bản sao workbook và worksheet mới.
- [ ] Đặt Country lên Detail để tạo dấu địa lý.
- [ ] Đặt Happiness Score lên Color và chọn Green-Blue Diverging.
- [ ] Lọc năm 2016 và khu vực châu Âu.
- [ ] Đặt Happiness Score lên Label và lọc điểm nhỏ hơn 6.0.
- [ ] Kiểm tra chiều thang màu, điều kiện lọc và khả năng đọc nhãn.
- [ ] Lưu, chia sẻ, đồng thời ghi rõ phạm vi dữ liệu trên tiêu đề hoặc phần mô tả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải đạt yêu cầu có bản sao workbook và worksheet riêng. Country tạo các dấu theo địa lý; Happiness Score điều khiển màu theo bảng Green-Blue Diverging và xuất hiện dưới dạng nhãn. Bộ lọc giới hạn dữ liệu vào năm 2016, châu Âu và điểm nhỏ hơn 6.0. Trước khi chia sẻ, cần xác nhận chú giải màu, trạng thái các bộ lọc và nhãn không che lấp nhau. Không cần nêu tên quốc gia hay điểm cụ thể để hoàn thành yêu cầu này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bản đồ với bảng xếp hạng** — bản đồ giúp nhìn vị trí địa lý; muốn so sánh thứ tự chính xác, hãy dùng biểu đồ thanh.
- **Nhầm màu phân kỳ với màu phân loại** — màu phân kỳ mã hóa mức độ trên một thang; màu phân loại thường phân biệt nhóm không có thứ tự.
- **Nhầm lọc với sửa dữ liệu** — bộ lọc ẩn các hàng không thỏa điều kiện trong góc nhìn, không thay đổi điểm gốc.
- **Nhầm tập con với toàn bộ thế giới** — bộ lọc năm, khu vực và ngưỡng điểm khiến bản đồ chỉ còn dữ liệu đáp ứng các điều kiện đó.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời của riêng bạn cho bốn gợi ý sau:

1. Vì sao Country được đặt vào Detail khi tạo bản đồ?
2. Màu và nhãn cùng mã hóa Happiness Score như thế nào, và chúng phục vụ hai nhu cầu đọc khác nhau ra sao?
3. Khi lọc năm 2016, châu Âu và điểm dưới 6.0, tập dữ liệu còn lại có ý nghĩa gì?
4. Nêu một kết luận mà bản đồ hỗ trợ và một kết luận mà bản đồ không đủ cơ sở để đưa ra.

## 11. Câu hỏi ôn tập

### Câu 1

Trong worksheet mới, thao tác nào cung cấp trường địa lý để Tableau tạo dấu theo quốc gia?

A. Kéo Country vào Detail  
B. Kéo Happiness Score vào Color  
C. Kéo Happiness Score vào Label  
D. Chọn bảng màu Green-Blue Diverging  

**Đáp án:** A. **Giải thích:** Country trên Detail xác định quốc gia cho từng dấu; B và C mã hóa điểm số, còn D chỉ chọn cách tô màu.

### Câu 2

Khi Happiness Score được đặt vào Color, điều gì xảy ra?

A. Mỗi quốc gia bị loại khỏi worksheet  
B. Màu của dấu biểu thị giá trị điểm trong dữ liệu  
C. Tableau đổi tên workbook  
D. Bộ lọc năm tự động chọn 2016  

**Đáp án:** B. **Giải thích:** Color dùng màu để biểu diễn giá trị; các thao tác còn lại không phải tác động của việc đặt trường lên Color.

### Câu 3

Bộ lọc Happiness Score nhỏ hơn 6.0 giữ lại những giá trị nào?

A. Chỉ các giá trị bằng 6.0  
B. Các giá trị lớn hơn hoặc bằng 6.0  
C. Các giá trị nhỏ hơn 6.0, không gồm đúng 6.0  
D. Mọi giá trị nếu quốc gia thuộc châu Âu  

**Đáp án:** C. **Giải thích:** Điều kiện “nhỏ hơn” là bất đẳng thức nghiêm ngặt; 6.0 không thỏa điều kiện.

### Câu 4

Chọn nhiều: Khi kiểm tra bản đồ trước khi chia sẻ, những việc nào giúp người xem diễn giải đúng?

A. Xác nhận chú giải cho biết đầu thấp và đầu cao  
B. Ẩn mọi bộ lọc đang tác động  
C. Kiểm tra nhãn có chồng lên nhau không  
D. Nêu rõ bản đồ đã lọc theo năm và khu vực nào  

**Đáp án:** A, C, D. **Giải thích:** Chú giải, nhãn dễ đọc và phạm vi lọc giúp diễn giải chính xác; ẩn bộ lọc có thể khiến người xem hiểu nhầm phạm vi.

### Câu 5

Đúng hay sai: Nếu hai quốc gia có màu khác nhau trên bản đồ điểm hạnh phúc, bản đồ chứng minh yếu tố nào đã gây ra khác biệt đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Màu mã hóa khác biệt trong dữ liệu nhưng không xác định nguyên nhân của khác biệt.

### Câu 6

Vì sao nên tạo bản sao workbook và worksheet mới trước khi thực hành?

A. Để tự động bổ sung điểm còn thiếu  
B. Để bảo toàn workbook ban đầu và làm việc trong trang riêng  
C. Để mọi bộ lọc áp dụng cho tất cả workbook trong hồ sơ  
D. Để bỏ qua bước kiểm tra chú giải  

**Đáp án:** B. **Giải thích:** Bản sao và worksheet mới giữ lại bản gốc, đồng thời tạo nơi riêng để xây dựng trực quan hóa.

### Câu 7

Giải thích ngắn gọn giới hạn của bản đồ sau khi lọc năm 2016, châu Âu và điểm dưới 6.0.

**Đáp án:** Bản đồ chỉ mô tả các quốc gia trong tập dữ liệu thỏa cả ba điều kiện lọc. Nó cho thấy phân bố địa lý và điểm được mã hóa, nhưng không chứng minh nguyên nhân của điểm số.

## 12. Tóm tắt kiến thức

- Lưu workbook “Just the Data - World Happiness” vào hồ sơ, tạo bản sao và bắt đầu worksheet mới để làm việc có tổ chức.
- Country trên Detail tạo dấu địa lý; Happiness Score trên Color mã hóa điểm bằng màu, còn trên Label hiển thị con số.
- Green-Blue Diverging cần được đọc qua chú giải để hiểu chiều và mức của thang màu.
- Bộ lọc năm 2016, châu Âu và điểm nhỏ hơn 6.0 xác định tập con đang hiển thị.
- Bản đồ giúp đọc phân bố địa lý nhưng không thay thế xếp hạng chính xác và không chứng minh quan hệ nhân quả.
- Kiểm tra nhãn, thang màu, bộ lọc, tiêu đề và mô tả trước khi lưu và chia sẻ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Thực hành Tableau Public (2): biểu đồ phát thải CO₂ theo quốc gia](./04-thuc-hanh-tableau-public-phat-thai-co2-theo-quoc-gia.md) để áp dụng thao tác Tableau vào một biểu đồ và câu hỏi dữ liệu khác.
