---
id: "gda-share--18"
title: "Thực hành Tableau Public (2): biểu đồ phát thải CO₂ theo quốc gia"
description: "Tạo và tùy chỉnh bản đồ phát thải CO₂ theo quốc gia trong Tableau Public, đồng thời hiểu vai trò của kiểu dữ liệu địa lý."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "phat-thai-co2"]
objectives:
  - "Giải thích cách Tableau nhận diện dữ liệu số, chuỗi ký tự và địa lý."
  - "Thực hiện các bước kết nối dữ liệu và tạo bản đồ CO₂ theo quốc gia."
  - "So sánh cách dùng màu sắc, kích thước và nhãn để mã hóa phép đo."
  - "Lưu, xuất bản hoặc xóa một trang tính trong Tableau Public."
prerequisites:
  - "Thực hành Tableau Public (1): bản đồ điểm hạnh phúc thế giới"
assessment: true
---

# Thực hành Tableau Public (2): biểu đồ phát thải CO₂ theo quốc gia
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tạo bản đồ phát thải CO₂ theo quốc gia trong Tableau Public. Bạn sẽ kết nối bảng dữ liệu, nhận diện kiểu trường, mã hóa phép đo bằng kích thước hoặc màu sắc, rồi lưu và xuất bản trực quan hóa.

## 1. Tổng quan
Tableau có thể biến một bảng dữ liệu thành bản đồ khi nhận ra trường quốc gia là dữ liệu địa lý. Trong bài thực hành này, ta dùng bảng `CO2 data cleaned` để thể hiện lượng phát thải CO₂ theo quốc gia. Mục tiêu không chỉ là bấm đúng nút, mà còn hiểu vì sao mỗi thao tác cần thiết và biểu đồ đang truyền đạt điều gì. Đây là phần tiếp nối thực hành tạo bản đồ trong Tableau Public.

## 2. Mục tiêu học tập
- [ ] Giải thích cách Tableau nhận diện dữ liệu số, chuỗi ký tự và địa lý.
- [ ] Thực hiện các bước kết nối dữ liệu và tạo bản đồ CO₂ theo quốc gia.
- [ ] So sánh cách dùng màu sắc, kích thước và nhãn để mã hóa phép đo.
- [ ] Lưu, xuất bản hoặc xóa một trang tính trong Tableau Public.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Thực hành Tableau Public (1): bản đồ điểm hạnh phúc thế giới](./03-thuc-hanh-tableau-public-ban-do-diem-hanh-phuc.md). Bài đó đã làm quen với việc kết nối dữ liệu và tạo bản đồ trong Tableau Public.

Hai khái niệm cần nhớ: một **dimension** (chiều dữ liệu) mô tả nhóm hoặc danh mục như tên quốc gia; một **measure** (phép đo) là giá trị có thể tổng hợp, chẳng hạn lượng phát thải. Bản đồ chỉ đúng khi trường quốc gia được nhận diện như một trường địa lý và giá trị đo được gắn với đúng quốc gia.

## 4. Thử đoán trước
1. Vì sao trường `Country Name` có thể tạo ra bản đồ, còn một chuỗi tên bất kỳ chưa chắc làm được?
2. Nếu kéo `CO2 kilotons` vào kích thước, yếu tố thị giác nào sẽ thay đổi?
3. Khi nào nên dùng màu sắc thay vì nhãn để giúp người đọc so sánh các quốc gia?

## 5. Kiến thức cốt lõi

### 5.1. Mở Tableau Public và bắt đầu một viz
Mở Tableau Public. Chọn biểu tượng hình tròn, vào **My Profile** (Hồ sơ của tôi), rồi chọn **Create a Viz** (Tạo một trực quan hóa). “Viz” là cách gọi ngắn của visualization, tức hình ảnh trực quan. Đây là điểm bắt đầu một tác phẩm mới trong hồ sơ Tableau Public.

### 5.2. Kết nối và xem trước dữ liệu
Tại trang tạo viz, kết nối dữ liệu từ tab **Files** (Tệp) nếu bảng nằm trên máy, hoặc chọn **New Data Source** (Nguồn dữ liệu mới) để khai báo nguồn khác. Sau khi kết nối, kéo sheet dữ liệu `CO2 data cleaned` vào vùng làm việc. Nhấp **Update now** để yêu cầu Tableau cập nhật phần xem trước dữ liệu.

Việc xem trước giúp xác nhận Tableau đã đọc được các cột và hàng. Nếu tiêu đề cột bị lệch, dữ liệu thiếu hoặc trường bị hiểu sai kiểu, phát hiện sớm sẽ dễ hơn trước khi dựng biểu đồ.

### 5.3. Nhận diện các biểu tượng kiểu dữ liệu
Tableau hiển thị ký hiệu cạnh trường để gợi ý kiểu dữ liệu:

| Ký hiệu | Kiểu dữ liệu | Ví dụ vai trò trong bài |
|---|---|---|
| `#` | Số | `CO2 kilotons`, dùng làm phép đo |
| `abc` | Chuỗi ký tự | `Country Name`, tên quốc gia |
| Quả cầu | Địa lý | Trường được Tableau dùng để định vị trên bản đồ |

Kiểu địa lý đặc biệt vì Tableau có thể đối chiếu tên địa điểm với vị trí địa lý để đặt dấu trên bản đồ. Chuỗi ký tự chỉ là văn bản nếu chưa được gán vai trò địa lý; chẳng hạn một trường tên quốc gia có thể cần được Tableau nhận diện đúng là quốc gia.

### 5.4. Tạo bản đồ phát thải theo quốc gia
Trong trang tính, nhấp đúp `Country Name`. Khi Tableau nhận diện trường này là địa lý, phần mềm tạo bản đồ và đặt dấu cho các quốc gia có dữ liệu. Sau đó kéo `CO2 kilotons` vào khu vực trang tính hoặc thẻ **Size** (Kích thước) để kích thước dấu thay đổi theo lượng phát thải.

Quy trình khái quát:

```mermaid
flowchart LR
A["Mở Create a Viz"] --> B["Kết nối dữ liệu"]
B --> C["Thêm CO2 data cleaned"]
C --> D["Cập nhật xem trước"]
D --> E["Nhận diện Country Name"]
E --> F["Tạo bản đồ"]
F --> G["Thêm CO2 kilotons"]
G --> H["Tùy chỉnh và xuất bản"]
```

### 5.5. Mã hóa dữ liệu bằng màu, kích thước và nhãn
Kéo một phép đo vào **Color** (Màu sắc), **Size** (Kích thước) hoặc **Label** (Nhãn) để thay đổi cách dấu biểu diễn dữ liệu. Đưa `CO2 kilotons` vào Color sẽ làm màu của dấu phụ thuộc vào giá trị. Đưa nó vào Size sẽ làm dấu lớn nhỏ theo giá trị. Đưa vào Label sẽ hiển thị con số hoặc nội dung của trường trên dấu.

Các kênh này phục vụ nhu cầu khác nhau. Kích thước làm nổi bật chênh lệch tương đối; màu giúp nhận ra nhóm giá trị; nhãn cho con số trực tiếp nhưng có thể làm bản đồ rối nếu quá nhiều nhãn.

### 5.6. Đổi trường và tiêu đề
Có thể nhấp đúp `Region` hoặc `CO2 Per Capita` để thay đổi trường đang dùng trong biểu đồ. `Region` là một nhóm địa lý; `CO2 Per Capita` là phép đo bình quân đầu người nếu trường đó có trong dữ liệu. Thay trường đồng nghĩa với thay câu hỏi mà bản đồ trả lời, vì vậy cần đọc tên trường và đơn vị trước khi đổi.

Để sửa tiêu đề, chọn **Edit Title** (Chỉnh sửa tiêu đề) và đặt tên `Global CO2 Emissions`. Tiêu đề này cho biết chủ đề chung; khi cần chính xác hơn, người tạo có thể bổ sung phạm vi hoặc đơn vị dựa trên thông tin thực có trong dữ liệu.

### 5.7. Xóa và xuất bản
**Clear Sheet** (Xóa nội dung trang tính) xóa cấu hình trực quan hóa trong sheet hiện tại để bắt đầu lại. Nếu muốn xóa cả trang tính, nhấp chuột phải vào tab sheet và chọn **Delete** (Xóa). Hai thao tác có phạm vi khác nhau.

Khi đã hoàn tất, vào **File** → **Publish As** (Xuất bản thành) để lưu và xuất bản viz lên Tableau Public. Hãy kiểm tra lại tiêu đề, trường dữ liệu và cách mã hóa trước khi xuất bản để người xem hiểu đúng biểu đồ.

## 6. Giải thích chi tiết

### Vì sao kiểu địa lý quan trọng?
Tên quốc gia là văn bản, nhưng bản đồ cần tọa độ hoặc vị trí có thể định vị. Khi Tableau nhận trường `Country Name` với vai trò địa lý, phần mềm có thể khớp tên với dữ liệu bản đồ nền và đặt dấu tương ứng. Nếu trường vẫn chỉ là chuỗi thông thường, nhấp đúp có thể tạo danh sách hoặc bảng thay vì bản đồ. Tên quốc gia trùng nhau, viết tắt khác chuẩn hoặc thiếu dữ liệu vị trí cũng có thể khiến một số dấu không xuất hiện đúng.

### Chọn cách biểu diễn phép đo
Nếu muốn so sánh chênh lệch quy mô giữa các quốc gia, Size có thể giúp người xem thấy dấu nào lớn hơn. Color phù hợp để nhận ra phân bố hoặc nhóm thấp, trung bình, cao; nên dùng thang màu có thứ tự và dễ phân biệt. Label hữu ích khi chỉ cần gọi tên hoặc đọc một vài giá trị, nhưng dán số lên mọi dấu có thể che bản đồ.

> [!TIP] Kiểm tra ý nghĩa
> Trước khi kéo trường vào Color, Size hoặc Label, tự hỏi người xem cần so sánh điều gì. Mỗi kênh nên trả lời một câu hỏi cụ thể, thay vì chỉ làm bản đồ nhiều màu hoặc nhiều chữ hơn.

### Đọc đúng phép đo
`CO2 kilotons` và `CO2 Per Capita` không trả lời cùng một câu hỏi. Tổng lượng phát thải phản ánh quy mô phát thải tổng thể theo quốc gia; phát thải bình quân đầu người chia giá trị cho dân số theo định nghĩa của dữ liệu. Một quốc gia đông dân có thể có tổng lớn nhưng giá trị bình quân đầu người thấp hơn một quốc gia khác. Không thể diễn giải hai trường thay thế cho nhau.

> [!WARNING] Cẩn thận với đơn vị
> Tên trường `CO2 kilotons` gợi ý đơn vị kiloton, nhưng hãy xác nhận định nghĩa và đơn vị trong dữ liệu trước khi ghi chúng vào tiêu đề hoặc kết luận. Không suy ra một con số phát thải cụ thể chỉ từ tên trường.

### Trước khi công bố
Kiểm tra bản đồ có đặt dấu ở đúng quốc gia không, trường đo có đúng mục đích không, và màu hoặc kích thước có dễ đọc không. Nếu một phép đo bị hiểu thành chuỗi, Tableau có thể không tổng hợp hay mã hóa như dự định. Tiêu đề `Global CO2 Emissions` là điểm khởi đầu, nhưng nội dung phát hành nên tránh hàm ý thời gian, đơn vị hoặc phạm vi mà dữ liệu không xác nhận.

## 7. Ví dụ minh họa
Giả sử bạn cần tạo bản đồ để xem tổng phát thải CO₂ được ghi trong bảng theo từng quốc gia. Không đặt ra số liệu cụ thể; ta chỉ dùng các trường đã nêu.

1. Mở Tableau Public, chọn biểu tượng hình tròn → **My Profile** → **Create a Viz**. Đây là nơi tạo viz gắn với hồ sơ.
2. Chọn tab **Files** nếu dữ liệu ở máy, hoặc **New Data Source** để kết nối nguồn mới. Chọn sheet `CO2 data cleaned`, kéo vào vùng làm việc và nhấn **Update now**. Xem trước để chắc chắn bảng đã tải.
3. Nhìn biểu tượng cạnh trường. Xác nhận `Country Name` được nhận diện địa lý và `CO2 kilotons` là số. Nếu `Country Name` chỉ hiện `abc`, cần xem vai trò địa lý của trường trước khi dựng bản đồ.
4. Nhấp đúp `Country Name`. Bản đồ hiện ra vì Tableau có thể định vị quốc gia. Kéo `CO2 kilotons` vào **Size** để dấu biểu diễn quy mô tương đối.
5. Nếu mục tiêu là nhìn nhóm giá trị, kéo phép đo vào **Color**; nếu cần đọc giá trị ở một số dấu, dùng **Label** một cách tiết chế. Chỉ đổi sang `Region` hoặc `CO2 Per Capita` khi câu hỏi phân tích cần nhóm vùng hoặc mức bình quân đầu người.
6. Chọn **Edit Title**, nhập `Global CO2 Emissions`, rồi rà lại nội dung và cách hiển thị. Khi sẵn sàng, vào **File** → **Publish As** để lưu và xuất bản. Nếu muốn làm lại nội dung sheet, dùng **Clear Sheet**; nếu muốn bỏ hẳn sheet, xóa tab bằng menu chuột phải → **Delete**.

Lý do của trình tự này là mỗi bước kiểm tra một điều kiện cho bước sau: dữ liệu phải được kết nối trước, vị trí phải nhận diện được trước khi có bản đồ, rồi phép đo mới được mã hóa và xuất bản.

## 8. Thực hành
Tạo một bản đồ từ `CO2 data cleaned` để biểu diễn `CO2 kilotons` theo `Country Name`. Không cần viết kết luận về quốc gia nào phát thải nhiều nhất nếu bạn chưa kiểm tra dữ liệu.

- [ ] Mở **My Profile** → **Create a Viz** trong Tableau Public.
- [ ] Kết nối dữ liệu từ **Files** hoặc **New Data Source**.
- [ ] Thêm sheet `CO2 data cleaned` và nhấn **Update now**.
- [ ] Kiểm tra `Country Name` là địa lý, `CO2 kilotons` là số.
- [ ] Tạo bản đồ bằng cách nhấp đúp `Country Name`.
- [ ] Đưa phép đo vào **Size** hoặc **Color**, rồi xem cách nào dễ so sánh hơn.
- [ ] Đặt tiêu đề `Global CO2 Emissions` bằng **Edit Title**.
- [ ] Thử **Clear Sheet** hoặc xóa một sheet thử nghiệm bằng **Delete**.
- [ ] Xuất bản bằng **File** → **Publish As** khi đã rà soát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lời giải đạt yêu cầu khi bản đồ được tạo từ trường `Country Name` đã nhận diện là địa lý, còn `CO2 kilotons` được đặt vào Size hoặc Color như một phép đo số. Tiêu đề cần là `Global CO2 Emissions`; trước khi xuất bản, kiểm tra lại dấu trên bản đồ và xem màu hoặc kích thước có thể đọc được. Chọn Clear Sheet để dọn cấu hình của trang tính hiện tại; chọn Delete từ menu tab nếu cần xóa cả sheet.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chuỗi tên với trường địa lý** — tên quốc gia có thể là văn bản thuần; kiểm tra biểu tượng quả cầu hoặc vai trò địa lý để Tableau định vị được.
- **Nhầm tổng phát thải với phát thải bình quân đầu người** — `CO2 kilotons` biểu diễn tổng theo đơn vị của trường, còn `CO2 Per Capita` là chỉ số theo đầu người; chúng trả lời câu hỏi khác nhau.
- **Nhầm màu với kích thước** — Color đổi màu dấu, Size đổi độ lớn dấu; chọn theo cách so sánh cần truyền đạt.
- **Nhầm Clear Sheet với Delete** — Clear Sheet xóa nội dung trực quan hóa; Delete xóa trang tính khỏi workbook.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân, mỗi câu bằng lời của mình:

1. Tableau cần nhận diện điều gì để có thể đặt tên quốc gia lên bản đồ?
2. Dữ liệu số, chuỗi ký tự và địa lý khác nhau thế nào trong thao tác này?
3. Khi nào bạn sẽ đưa một phép đo vào Color, Size hoặc Label?
4. Bạn sẽ kiểm tra điều gì trước khi chọn **Publish As**?

## 11. Câu hỏi ôn tập

### Câu 1
Khi đã kết nối dữ liệu, thao tác nào yêu cầu Tableau hiển thị bản xem trước sau khi thêm sheet?

A. Chọn **Edit Title**  
B. Nhấp **Update now**  
C. Chọn **Publish As**  
D. Chọn **Delete**  

**Đáp án:** B. **Giải thích:** Update now cập nhật bản xem trước; Edit Title chỉ sửa tiêu đề, Publish As xuất bản, còn Delete xóa sheet.

### Câu 2
Biểu tượng nào gợi ý một trường có vai trò địa lý?

A. `abc`  
B. `#`  
C. Quả cầu  
D. Hình nhãn  

**Đáp án:** C. **Giải thích:** Quả cầu biểu thị kiểu địa lý. `abc` là chuỗi ký tự, còn `#` là số.

### Câu 3
Bạn muốn dấu trên bản đồ lớn nhỏ theo lượng phát thải. Nên kéo `CO2 kilotons` vào đâu?

A. **Size**  
B. **Edit Title**  
C. **Label**  
D. **Files**  

**Đáp án:** A. **Giải thích:** Size điều khiển kích thước dấu; Edit Title sửa tên, Label hiển thị nội dung, Files là nơi chọn tệp dữ liệu.

### Câu 4
Thao tác nào sau đây có thể dùng để tạo bản đồ quốc gia? (chọn nhiều)

A. Nhấp đúp `Country Name` khi trường được nhận diện là địa lý.  
B. Đưa `CO2 kilotons` vào tiêu đề.  
C. Chọn `Clear Sheet` sau khi xóa tab.  
D. Kết nối dữ liệu có trường quốc gia và để Tableau định vị trường đó.  

**Đáp án:** A, D. **Giải thích:** Nhấp đúp trường địa lý hoặc kết nối dữ liệu với trường quốc gia nhận diện được sẽ giúp tạo bản đồ. Đưa phép đo vào tiêu đề không tạo vị trí; Clear Sheet xóa nội dung sheet.

### Câu 5
Đúng hay sai: `CO2 Per Capita` và `CO2 kilotons` luôn là hai cách ghi giống nhau cho cùng một đại lượng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổng phát thải và phát thải bình quân đầu người là các phép đo khác nhau, có ý nghĩa khác nhau.

### Câu 6
Bạn muốn bắt đầu lại cấu hình trực quan hóa trong sheet hiện tại nhưng giữ trang tính. Nên chọn thao tác nào?

A. **Publish As**  
B. **Delete** từ tab sheet  
C. **Clear Sheet**  
D. **My Profile**  

**Đáp án:** C. **Giải thích:** Clear Sheet dọn nội dung trực quan hóa hiện tại. Delete xóa hẳn sheet; Publish As xuất bản, My Profile mở khu vực hồ sơ.

### Câu 7
Hãy nêu ngắn gọn hai điều cần kiểm tra trước khi xuất bản bản đồ CO₂.

**Đáp án:** Cần xác nhận `Country Name` được nhận diện là địa lý và phép đo được chọn đúng với câu hỏi, chẳng hạn tổng phát thải hay mức bình quân đầu người. Sau đó kiểm tra tiêu đề và khả năng đọc của màu hoặc kích thước trước khi chọn **Publish As**.

## 12. Tóm tắt kiến thức
- Trong Tableau Public, bắt đầu bằng **My Profile** → **Create a Viz**, kết nối dữ liệu từ **Files** hoặc **New Data Source**.
- Thêm sheet `CO2 data cleaned`, nhấn **Update now** và xác nhận các trường đã tải đúng.
- `#` là số, `abc` là chuỗi; quả cầu đánh dấu vai trò địa lý để Tableau định vị địa điểm.
- Nhấp đúp `Country Name` để tạo bản đồ; dùng `CO2 kilotons` trên Color, Size hoặc Label theo mục tiêu so sánh.
- `CO2 Per Capita` khác với tổng phát thải; dùng **Clear Sheet** để dọn nội dung, **Delete** để xóa sheet, và **Publish As** để lưu, xuất bản.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
[Quy tắc 5 giây và bảng màu phân kỳ trong Tableau](./05-quy-tac-5-giay-va-bang-mau-phan-ky-trong-tableau.md) sẽ giúp bạn đánh giá nhanh mức độ dễ hiểu và chọn màu phù hợp cho trực quan hóa trong Tableau.
