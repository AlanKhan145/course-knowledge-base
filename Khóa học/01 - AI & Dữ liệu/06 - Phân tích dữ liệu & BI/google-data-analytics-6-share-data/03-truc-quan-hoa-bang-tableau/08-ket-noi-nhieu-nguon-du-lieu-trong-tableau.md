---
id: "gda-share--22"
title: "Kết nối nhiều nguồn dữ liệu trong Tableau (tùy chọn)"
description: "Giải thích cách kết nối, ghép và kiểm tra bốn tập dữ liệu trong Tableau để tạo một hình ảnh hóa có thể so sánh nhiều chỉ số."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "ket-noi-du-lieu"]
objectives:
  - "Giải thích mục đích và cách hoạt động cơ bản của việc ghép nhiều tập dữ liệu trong Tableau."
  - "Liệt kê các bước kết nối CO₂, năng lượng, GDP và dân số theo năm và quốc gia."
  - "Phân biệt kiểu dữ liệu văn bản, số và ngày để nhận diện lỗi trước khi trực quan hóa."
  - "Vận dụng quy trình tạo, lọc và lưu một hình ảnh hóa từ nhiều tập dữ liệu."
prerequisites:
  - "Thực hành Tableau (3): biểu đồ phân tán, đường xu hướng và bảng điều khiển đầu tiên"
assessment: true
---

# Kết nối nhiều nguồn dữ liệu trong Tableau (tùy chọn)

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn kết nối bốn tập dữ liệu và ghép chúng bằng năm cùng tên quốc gia. Ghép đúng giúp so sánh các chỉ số trong một hình ảnh; ghép sai có thể làm mất dòng hoặc nhân đôi kết quả.

## 1. Tổng quan

Một câu hỏi phân tích đôi khi cần nhiều tập dữ liệu: một bảng có phát thải CO₂, bảng khác có năng lượng, GDP hoặc dân số. Tableau có thể kết hợp các bảng để người phân tích đặt những trường liên quan cạnh nhau trong một hình ảnh hóa. Bài tùy chọn này nối tiếp phần thực hành biểu đồ phân tán và bảng điều khiển trong [Thực hành Tableau (3): biểu đồ phân tán, đường xu hướng và bảng điều khiển đầu tiên](./07-thuc-hanh-tableau-bieu-do-phan-tan-va-bang-dieu-khien-dau-tien.md). Trọng tâm ở đây là chuẩn bị dữ liệu, ghép bảng và kiểm tra kết quả trước khi chia sẻ dự án phân tích phức tạp hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và cách hoạt động cơ bản của việc ghép nhiều tập dữ liệu trong Tableau.
- [ ] Liệt kê các bước kết nối CO₂, năng lượng, GDP và dân số theo năm và quốc gia.
- [ ] Phân biệt kiểu dữ liệu văn bản, số và ngày để nhận diện lỗi trước khi trực quan hóa.
- [ ] Vận dụng quy trình tạo, lọc và lưu một hình ảnh hóa từ nhiều tập dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên biết cách đưa trường dữ liệu vào kệ trong một worksheet, chẳng hạn Detail, Color và Filters. Bài trước cũng đã thực hành tạo biểu đồ phân tán và bảng điều khiển trong Tableau.

Một **tập dữ liệu** (dataset) thường là một bảng gồm các dòng quan sát và các cột thuộc tính. **JOIN** (phép ghép bảng) nối các dòng từ hai bảng dựa trên cột chung. Trong bài này, hai cột chung dự kiến là năm và tên quốc gia. Tableau chỉ ghép chính xác khi giá trị tương ứng khớp nhau và có kiểu dữ liệu tương thích.

## 4. Thử đoán trước

1. Nếu hai bảng đều có cột năm nhưng một bên lưu năm dưới dạng văn bản, điều gì có thể xảy ra khi ghép?
2. Vì sao ghép theo cả năm lẫn quốc gia thường phù hợp hơn ghép theo quốc gia?
3. Nếu một quốc gia biến mất sau khi ghép, bạn sẽ kiểm tra điều gì trước?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao dùng nhiều nguồn dữ liệu?

Kết nối nhiều tập dữ liệu giúp so sánh nhiều chỉ số trong cùng một hình ảnh hóa, trực quan hóa sự kết hợp giữa các dữ liệu và chia sẻ dự án phân tích phức tạp hơn. Chẳng hạn, nếu dữ liệu CO₂, năng lượng, GDP và dân số có cùng thông tin quốc gia và năm, người phân tích có thể khảo sát các trường đó cùng nhau.

Việc có thể đặt nhiều trường trong một biểu đồ không đồng nghĩa các trường có quan hệ nhân quả. Hình ảnh hóa cho thấy mối liên hệ hoặc sự biến động đồng thời; cần phân tích thêm trước khi kết luận điều gì gây ra điều gì.

### 5.2. Khóa ghép phải xác định đúng một quan sát

**Khóa ghép** là cột hoặc nhóm cột được dùng để nhận diện cùng một đối tượng ở nhiều bảng. Một nước xuất hiện trong nhiều năm, vì vậy chỉ dùng tên quốc gia có thể ghép một dòng với nhiều dòng khác. Dùng cả năm và tên quốc gia thường xác định quan sát cụ thể hơn.

| Thành phần | Vai trò trong bài | Cần kiểm tra |
|---|---|---|
| Năm | Phân biệt thời điểm của quan sát | Cùng biểu diễn năm và cùng kiểu dữ liệu |
| Tên quốc gia | Phân biệt địa điểm | Cách viết và khoảng trắng nhất quán |
| Giá trị chỉ số | Số liệu cần phân tích | Được nhận diện là số, không phải chuỗi |

Quy trình kết nối khái quát:

```mermaid
flowchart LR
    A["Chuẩn bị bốn tập dữ liệu"] --> B["Kết nối CO₂ trong Tableau"]
    B --> C["Thêm năng lượng GDP dân số"]
    C --> D["Ghép theo năm và quốc gia"]
    D --> E["Kiểm tra kiểu dữ liệu"]
    E --> F["Tạo hình ảnh và lưu"]
```

### 5.3. Kiểu dữ liệu ảnh hưởng phép tính và ghép

Một cột có thể trông như số nhưng được lưu dưới dạng **chuỗi** (string), tức văn bản. Chuyển Năng lượng từ chuỗi sang số thập phân và GDP từ chuỗi sang số nguyên giúp Tableau hiểu chúng là giá trị số. Cột Năm cần đổi sang kiểu **Date** (ngày) theo hướng dẫn thực hành, để Tableau xử lý trường này như thời gian.

Trước khi đổi kiểu, xem thử các giá trị: ký hiệu tiền tệ, dấu phân cách hoặc chữ chen trong số có thể khiến một số giá trị không chuyển đổi được. Chọn số nguyên chỉ phù hợp nếu dữ liệu GDP thực sự không cần phần thập phân; nếu có phần lẻ quan trọng, cần kiểu số phù hợp hơn.

### 5.4. Tạo biểu đồ sau khi kết nối

Trong Sheet 1, kéo Tên quốc gia vào Detail để mỗi quốc gia là một dấu riêng. Kéo CO₂ bình quân đầu người vào Color để màu sắc biểu diễn mức độ của chỉ số. Thực hành được mô tả dùng bảng màu đỏ–xanh lá, đặt Start = 0 và End = 62, rồi thêm Năm vào Filters để chọn thời điểm.

Giới hạn màu 0–62 là thiết lập cụ thể của bài thực hành, không phải giới hạn phổ quát cho mọi bộ dữ liệu. Hãy kiểm tra miền giá trị và ý nghĩa màu trước khi áp dụng vào dữ liệu khác.

### 5.5. Lưu và chia sẻ

Sau khi kiểm tra worksheet, chọn Lưu hoặc Xuất bản trong Tableau Public. Có thể tạo **bản trích xuất** (extract), tức bản dữ liệu được lưu để Tableau sử dụng, nếu quy trình làm việc yêu cầu. Cân nhắc chọn extract khi cần một bản dữ liệu đóng gói để làm việc hoặc chia sẻ; xác nhận bản đó phản ánh đúng dữ liệu định dùng.

## 6. Giải thích chi tiết

Khi ghép CO₂ với ba bảng còn lại, mỗi phép ghép cần dựa trên hai trường tương ứng: Năm và Tên quốc gia. Nếu một bảng ghi “Việt Nam” còn bảng khác ghi tên có dấu hoặc cách viết khác, Tableau có thể không tìm thấy cặp tương ứng. Tương tự, kiểu dữ liệu khác nhau giữa hai cột năm có thể khiến các giá trị trông giống nhau nhưng không được xem là tương đương.

Loại ghép quyết định cách giữ dòng. Với ghép trong (inner join), chỉ các khóa có mặt ở cả hai bảng được giữ. Với ghép trái (left join), tất cả dòng của bảng bên trái được giữ, còn trường không tìm thấy ở bảng kia có thể rỗng. Vì vậy, cần biết Tableau đang dùng kiểu ghép nào và xác định bảng nào làm phía trái trước khi diễn giải số lượng dòng. Kiểm tra số dòng, giá trị trống và một vài quốc gia-năm mẫu sau mỗi lần ghép.

> [!TIP] Kiểm tra khóa
> Chọn vài cặp quốc gia-năm có mặt ở cả hai bảng và xác nhận các trường đã ghép hiện ra. Nếu xuất hiện giá trị rỗng bất ngờ, kiểm tra chính tả, khoảng trắng, kiểu dữ liệu và năm.

> [!WARNING] Cảnh giác nhân dòng
> Nếu một bảng có nhiều dòng cho cùng một quốc gia-năm, phép ghép có thể tạo nhiều tổ hợp dòng. Khi cộng các chỉ số, kết quả có thể bị nhân lên. Hãy kiểm tra tính duy nhất của khóa ghép trước khi tin vào tổng hoặc trung bình.

Khi cập nhật dữ liệu, nút Update Now yêu cầu Tableau làm mới theo thay đổi hoặc dữ liệu vừa kết nối. Sau đó cần xem lại worksheet: trường màu, bộ lọc, số lượng dấu và giá trị hiển thị. Không nên mặc định rằng biểu đồ còn đúng chỉ vì nó vẫn được vẽ.

> [!NOTE] Màu sắc
> Đỏ–xanh lá là lựa chọn trong quy trình này. Với người khó phân biệt một số màu, hoặc khi màu đỏ/xanh mang ý nghĩa văn hóa khác, chọn bảng màu dễ phân biệt và kiểm tra lại cách diễn giải.

## 7. Ví dụ minh họa

Giả sử bạn có bốn tập dữ liệu giả định: CO₂, Năng lượng, GDP và Dân số. Mỗi bảng có một dòng cho từng quốc gia-năm. Mục tiêu là xem mức CO₂ bình quân đầu người theo quốc gia trong một năm được chọn, đồng thời giữ các chỉ số khác sẵn có để so sánh trong workbook.

1. Chuẩn bị cả bốn tập và kiểm tra xem có cột năm, tên quốc gia hay không. Nếu tên cột khác nhau, xác định cột tương đương trong từng bảng.
2. Đăng nhập Tableau Public, tạo tài khoản nếu cần, rồi nhấp Create Viz để bắt đầu. Kết nối tập CO₂ trước.
3. Nhấp dấu cộng để thêm Năng lượng, GDP và Dân số. Tạo các phép ghép từ CO₂ sang từng bảng theo Năm và Tên quốc gia. Lý do: hai trường này xác định cùng quốc gia tại cùng thời điểm.
4. Đổi Năm thành Date. Đổi trường Năng lượng từ chuỗi sang số thập phân, GDP từ chuỗi sang số nguyên. Nhấn Update Now và kiểm tra dữ liệu trống hoặc giá trị không chuyển kiểu được.
5. Mở Sheet 1. Đưa Tên quốc gia vào Detail, CO₂ bình quân đầu người vào Color; đặt bảng màu đỏ–xanh lá và Start = 0, End = 62 như thiết lập bài thực hành. Thêm Năm vào Filters và chọn năm cần xem.
6. Rà soát một vài quốc gia, xác nhận số dấu phù hợp và màu phản ánh đúng giá trị. Lưu hoặc xuất bản; tạo extract nếu cần.

Các bước này tạo ra một cách xem có thể so sánh theo quốc gia và năm. Nếu dữ liệu có nhiều dòng cho mỗi khóa hoặc thiếu quốc gia ở một bảng, hãy giải quyết vấn đề ghép trước khi rút ra kết luận.

## 8. Thực hành

Bạn có bốn tập dữ liệu CO₂, Năng lượng, GDP và Dân số. Hãy kết nối chúng trong Tableau Public và tạo worksheet thể hiện CO₂ bình quân đầu người theo quốc gia, có thể lọc theo năm.

- [ ] Kết nối CO₂ trước, sau đó thêm ba tập còn lại bằng dấu cộng.
- [ ] Ghép mỗi tập với CO₂ qua Năm và Tên quốc gia.
- [ ] Đổi Năm sang Date; Năng lượng sang số thập phân; GDP sang số nguyên.
- [ ] Nhấn Update Now và kiểm tra vài khóa ghép.
- [ ] Đặt Tên quốc gia ở Detail, CO₂ bình quân đầu người ở Color.
- [ ] Chọn đỏ–xanh lá, Start = 0, End = 62; thêm Năm vào Filters.
- [ ] Kiểm tra dòng trống hoặc dấu hiệu nhân dòng, rồi lưu hoặc xuất bản; cân nhắc extract nếu cần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kết nối CO₂ rồi thêm Năng lượng, GDP và Dân số. Ghép từng bảng vào CO₂ bằng cả Năm lẫn Tên quốc gia. Đổi kiểu dữ liệu đúng yêu cầu, cập nhật kết nối, rồi kiểm tra một vài cặp khóa để tìm giá trị rỗng hoặc trùng lặp. Trong Sheet 1, dùng Tên quốc gia ở Detail và CO₂ bình quân đầu người ở Color; đặt thang màu và bộ lọc năm như đề bài. Cuối cùng kiểm tra worksheet trước khi lưu hoặc xuất bản, và tạo extract nếu quy trình cần bản trích xuất.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kết nối với ghép** — kết nối thêm một tập dữ liệu mới; ghép xác định cách các dòng của hai bảng khớp qua khóa chung.
- **Nhầm tên cột giống nhau với khóa chắc chắn đúng** — cần kiểm tra giá trị và kiểu dữ liệu, không chỉ tiêu đề cột.
- **Nhầm chuỗi chứa chữ số với trường số** — văn bản không tự động hỗ trợ phép tính số học như mong muốn.
- **Nhầm Start = 0, End = 62 với quy tắc bắt buộc** — đó là thiết lập cụ thể của thực hành; dữ liệu khác cần thang màu phù hợp.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần ghép CO₂ với các tập dữ liệu khác?
2. Vì sao nên dùng cả Năm và Tên quốc gia làm khóa?
3. Điều gì có thể xảy ra nếu trường số vẫn được lưu dưới dạng chuỗi?
4. Bạn sẽ kiểm tra những gì trước khi xuất bản hình ảnh hóa?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc kết nối nhiều tập dữ liệu trong Tableau là gì?

A. So sánh các trường liên quan trong cùng hình ảnh hóa  
B. Tự động chứng minh một chỉ số gây ra chỉ số khác  
C. Xóa các dòng trùng khỏi mọi bảng  
D. Thay thế việc kiểm tra chất lượng dữ liệu  

**Đáp án:** A. **Giải thích:** Nhiều tập dữ liệu cho phép so sánh và kết hợp thông tin trong hình ảnh hóa. B suy diễn nhân quả, C không phải chức năng mặc định, D bỏ qua bước kiểm tra cần thiết.

### Câu 2

Trong quy trình thực hành, trường Năng lượng cần được đổi từ kiểu nào sang kiểu nào?

A. Ngày sang chuỗi  
B. Chuỗi sang số thập phân  
C. Số nguyên sang ngày  
D. Số thập phân sang chuỗi  

**Đáp án:** B. **Giải thích:** Quy trình yêu cầu chuyển Năng lượng từ chuỗi sang số thập phân để Tableau nhận biết giá trị là số.

### Câu 3

Đâu là khóa ghép được yêu cầu trong thực hành?

A. GDP và Dân số  
B. CO₂ và Năng lượng  
C. Năm và Tên quốc gia  
D. Màu và bộ lọc  

**Đáp án:** C. **Giải thích:** Năm và Tên quốc gia xác định cùng địa điểm tại cùng thời điểm; các lựa chọn khác không phải khóa chung được nêu.

### Câu 4

Chọn các thao tác đúng cho worksheet theo quy trình (chọn nhiều).

A. Đưa Tên quốc gia vào Detail  
B. Đưa Năm vào Color thay CO₂ bình quân đầu người  
C. Đưa CO₂ bình quân đầu người vào Color  
D. Thêm Năm vào Filters  

**Đáp án:** A, C, D. **Giải thích:** Ba thao tác này khớp với thiết lập worksheet. B không đúng với ánh xạ trường được yêu cầu.

### Câu 5

Đúng hay sai: đặt Start = 0 và End = 62 là quy tắc áp dụng cho mọi tập dữ liệu CO₂.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đây là thiết lập trong quy trình thực hành. Với dữ liệu khác, cần xem miền giá trị và mục đích biểu đồ.

### Câu 6

Bạn nhận thấy vài quốc gia có chỉ số rỗng sau khi ghép. Việc nên kiểm tra đầu tiên là gì?

A. Đổi tất cả màu sang một màu  
B. Xóa bộ lọc năm  
C. Xuất bản workbook ngay  
D. Kiểm tra khóa ghép, cách viết và kiểu dữ liệu  

**Đáp án:** D. **Giải thích:** Giá trị khóa không khớp hoặc kiểu dữ liệu khác nhau có thể làm ghép thất bại. Các thao tác còn lại không xác định nguyên nhân.

### Câu 7

Tại sao việc có nhiều dòng cho cùng một quốc gia-năm có thể gây vấn đề?

A. Tableau không thể hiển thị trường quốc gia  
B. Phép ghép có thể tạo nhiều tổ hợp dòng và làm sai tổng  
C. Bảng màu tự chuyển sang đơn sắc  
D. Nút lưu bị vô hiệu hóa  

**Đáp án:** B. **Giải thích:** Khóa không duy nhất có thể nhân số dòng sau ghép, khiến tổng hoặc trung bình bị méo. Những lựa chọn khác không phải hệ quả của vấn đề khóa trùng.

### Câu 8

Nêu quy trình ngắn gọn để tạo và lưu hình ảnh hóa CO₂ theo quốc gia có bộ lọc năm từ bốn tập dữ liệu.

**Đáp án:** Kết nối CO₂, thêm Năng lượng, GDP và Dân số, rồi ghép từng bảng với CO₂ theo Năm và Tên quốc gia. Chỉnh kiểu dữ liệu, cập nhật và kiểm tra kết quả; trong Sheet 1 đặt quốc gia ở Detail, CO₂ bình quân đầu người ở Color, thêm Năm vào Filters, sau đó lưu hoặc xuất bản và tạo extract nếu cần.

## 12. Tóm tắt kiến thức

- Nhiều tập dữ liệu hỗ trợ so sánh, kết hợp thông tin và chia sẻ phân tích phức tạp hơn.
- Bài thực hành kết nối CO₂, Năng lượng, GDP và Dân số, ghép qua Năm và Tên quốc gia.
- Kiểu dữ liệu cần phù hợp: Năm là Date, Năng lượng là số thập phân, GDP là số nguyên theo quy trình.
- Worksheet dùng Tên quốc gia ở Detail, CO₂ bình quân đầu người ở Color và Năm trong Filters.
- Kiểm tra khóa, giá trị trống và dòng bị nhân trước khi lưu hoặc xuất bản.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./09-on-tap-module-3.md) để củng cố các khái niệm Tableau trước khi chuyển sang kể chuyện bằng dữ liệu.
