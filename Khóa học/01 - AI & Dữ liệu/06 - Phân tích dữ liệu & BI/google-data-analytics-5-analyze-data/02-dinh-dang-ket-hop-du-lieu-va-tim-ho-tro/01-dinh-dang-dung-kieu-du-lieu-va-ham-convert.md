---
id: "gda-analyze--08"
title: "Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị"
description: "Sau bài này, bạn có thể chọn kiểu dữ liệu phù hợp, đổi đơn vị bằng CONVERT và cố định kết quả công thức khi cần."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "dinh-dang-du-lieu", "bang-tinh"]
objectives:
  - "Giải thích vì sao kiểu dữ liệu và đơn vị nhất quán ảnh hưởng đến phân tích."
  - "Phân biệt định dạng hiển thị với chuyển đổi đơn vị đo lường."
  - "Vận dụng hàm CONVERT để đổi nhiệt độ và tốc độ trong bảng tính."
  - "Cố định kết quả công thức bằng Paste values only."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị

> [!SUMMARY] Tóm tắt nhanh
> Kiểu dữ liệu và đơn vị không nhất quán có thể làm sai thứ tự, phép tính và kết luận. Bài này hướng dẫn định dạng cột, đổi đơn vị bằng CONVERT và thay công thức bằng giá trị cố định khi phù hợp.

## 1. Tổng quan

Sau khi tổ chức, sắp xếp và lọc dữ liệu, nhà phân tích cần chắc rằng mỗi giá trị được hiểu đúng. Một ngày lưu như văn bản có thể xếp theo chữ cái; một con số hiển thị như tiền tệ vẫn có thể chưa cùng đơn vị với các số khác. Bài này mở đầu Module 2, tập trung vào định dạng, chuyển đổi và giữ ổn định kết quả. Bạn sẽ dùng bảng tính để nhận diện các vấn đề đó trước khi phân tích sâu hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao kiểu dữ liệu và đơn vị nhất quán ảnh hưởng đến phân tích.
- [ ] Phân biệt định dạng hiển thị với chuyển đổi đơn vị đo lường.
- [ ] Vận dụng hàm CONVERT để đổi nhiệt độ và tốc độ trong bảng tính.
- [ ] Cố định kết quả công thức bằng Paste values only.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-to-chuc-sap-xep-va-loc-du-lieu/07-on-tap-module-1.md), nhất là cách sắp xếp dữ liệu và nhận biết cấu trúc bảng. Hãy nhớ hai ý: một cột nên chứa cùng loại thông tin; và thao tác sắp xếp chỉ đáng tin khi bảng tính hiểu đúng giá trị trong cột.

## 4. Thử đoán trước

1. Nếu ngày “2/10/2024” được lưu thành văn bản, điều gì có thể xảy ra khi sắp xếp?
2. Đổi định dạng hiển thị sang tiền tệ có làm một số USD tự động thành GBP không?
3. Khi nào bạn muốn thay một công thức bằng kết quả cố định?

## 5. Kiến thức cốt lõi

### 5.1. Kiểu dữ liệu quyết định cách bảng tính xử lý giá trị

**Data type** (kiểu dữ liệu) cho biết một giá trị được hiểu là số, ngày tháng, văn bản, phần trăm hay loại khác. Định dạng có thể ảnh hưởng cách hiển thị và đôi khi cách diễn giải dữ liệu. Ví dụ, giá trị số có thể được hiển thị với ký hiệu tiền tệ; chuỗi ký tự trông giống ngày chưa chắc đã được lưu như ngày thật.

Định dạng phù hợp giúp phép tính và sắp xếp có ý nghĩa. Việc đổi cách hiển thị không phải lúc nào cũng chuyển đổi nội dung hoặc quy đổi đơn vị. Vì vậy cần kiểm tra cả kiểu giá trị lẫn đơn vị đo.

### 5.2. Định dạng hiển thị và chuyển đổi đơn vị là hai việc khác nhau

**Number format** (định dạng số) quy định cách giá trị được trình bày, chẳng hạn số, tiền tệ, ngày tháng hay phần trăm. Trên bảng tính, bạn thường chọn cột, mở menu định dạng trên thanh công cụ, rồi chọn kiểu thích hợp. Nếu cần cách trình bày riêng, có thể dùng “Custom number format” (định dạng số tùy chỉnh).

**Unit conversion** (chuyển đổi đơn vị) tính ra một giá trị tương đương theo đơn vị khác. Chọn định dạng tiền tệ cho một con số không biến USD thành GBP; muốn so sánh hai đồng tiền, cần biết tỷ giá phù hợp và thời điểm áp dụng. Hàm CONVERT dành cho các đơn vị đo lường được hỗ trợ, như nhiệt độ hoặc tốc độ.

| Nhu cầu | Ví dụ | Cách xử lý |
|---|---|---|
| Trình bày con số | Ngân sách có ký hiệu $ | Chọn định dạng tiền tệ |
| Đổi đơn vị đo | Nhiệt độ °F sang °C | Dùng CONVERT |
| Đổi đồng tiền | USD sang GBP | Áp dụng tỷ giá, không dùng CONVERT |
| Sửa kiểu ngày | Chuỗi văn bản thành ngày | Chuyển đổi kiểu ngày thích hợp |

### 5.3. Hàm CONVERT tính giá trị tương đương

**CONVERT** (hàm chuyển đổi đơn vị) nhận giá trị cần đổi cùng đơn vị ban đầu và đơn vị đích. Trong bảng tính, công thức có dạng:

`=CONVERT(giá_trị, "đơn_vị_nguồn", "đơn_vị_đích")`

Ví dụ `=CONVERT(B2, "F", "C")` đọc nhiệt độ ở B2 theo Fahrenheit và trả về giá trị Celsius tương đương. Đặt kết quả trong một cột mới để giữ nguyên dữ liệu gốc, rồi sao chép công thức xuống các dòng khác bằng fill handle (tay nắm điền).

### 5.4. Khóa kết quả khi không muốn giữ liên kết công thức

Một công thức thường cập nhật khi tham chiếu thay đổi. Đôi lúc đó là điều cần thiết; đôi lúc bạn muốn lưu một ảnh chụp tĩnh của kết quả để tiếp tục làm việc mà không phụ thuộc công thức hoặc ô nguồn.

**Paste values only** (chỉ dán giá trị) thay công thức bằng giá trị đang được tính. Sao chép ô/cột công thức, chọn ô đích, rồi dùng Paste special > Paste values only. Ô đích vẫn giữ con số kết quả nhưng không còn phép tính liên kết.

## 6. Giải thích chi tiết

Định dạng đúng quan trọng vì các phép phân tích dựa vào cách công cụ hiểu dữ liệu. Nếu ngày bị coi là chuỗi, sắp xếp có thể theo thứ tự chữ thay vì thời gian. Nếu cột có nhiều đơn vị, tổng hoặc so sánh trực tiếp dễ dẫn đến kết quả sai. Các bên liên quan có thể dựa vào danh sách hay tổng hợp đó để ra quyết định, nên lỗi kiểu dữ liệu cần được xử lý sớm.

Hãy hình dung một cột ngân sách phim gồm giá trị USD và GBP. Cùng dùng ký hiệu tiền tệ hoặc cùng số chữ số thập phân chỉ làm chúng trông đồng bộ; chưa tạo ra cùng thước đo. Cần biết đồng tiền của từng dòng và tỷ giá áp dụng trước khi so sánh. Ngược lại, đổi Fahrenheit sang Celsius là chuyển đổi nhiệt độ có công thức đơn vị rõ ràng, phù hợp với CONVERT.

> [!TIP] Giữ cột gốc
> Tạo cột kết quả mới khi chuyển đổi. Cách này giúp so sánh đầu vào với kết quả, kiểm tra lỗi và quay lại nếu chọn nhầm đơn vị.

> [!WARNING] Kiểm tra đơn vị
> CONVERT chỉ phù hợp với các đơn vị đo lường được hỗ trợ. Không dùng hàm này để đổi USD sang GBP. Quy đổi tiền cần tỷ giá và quy ước thời điểm rõ ràng.

> [!NOTE] Công thức hay giá trị
> Giữ công thức nếu dữ liệu nguồn còn có thể thay đổi và bạn muốn kết quả tự cập nhật. Dán giá trị khi cần cố định kết quả hoặc chia sẻ dữ liệu cuối cùng mà không cần công thức tham chiếu.

Khi áp dụng định dạng, chọn đúng phạm vi trước khi thao tác. Trong bảng dữ liệu phim, cột M là Budget ($) và cột N là Box Office Revenue ($). Chọn từng cột hoặc cả vùng phù hợp, rồi dùng biểu tượng $ trên thanh công cụ để đặt định dạng tiền tệ. Sau đó kiểm tra một vài ô: ký hiệu và số chữ số có dễ đọc không, giá trị có còn là số dùng được trong phép tính không.

Chuyển một cột thành phần trăm hoặc ngày tháng cũng cần kiểm tra ý nghĩa. Ví dụ, định dạng 0.25 thành phần trăm thường trình bày thành 25%; nếu dữ liệu ban đầu là số 25 với ý nghĩa 25%, chọn định dạng phần trăm có thể hiển thị thành 2500%. Hãy xác minh cách dữ liệu được lưu trước khi áp dụng định dạng hàng loạt. Bài tiếp theo sẽ thực hành cụ thể việc chuyển chuỗi thành ngày, số, phần trăm và kết hợp cột.

## 7. Ví dụ minh họa

Giả sử bảng thời tiết có nhiệt độ Fahrenheit ở cột B, tốc độ gió theo mph ở cột D, và các cột trống F, H để lưu kết quả. Mục tiêu là thêm nhiệt độ Celsius và tốc độ mét/giây mà vẫn giữ dữ liệu ban đầu.

1. Chọn ô F2 và nhập `=CONVERT(B2, "F", "C")`. Công thức nói rõ giá trị lấy từ B2, đơn vị hiện tại là F và đơn vị đích là C.
2. Nhấn Enter rồi xem kết quả ở F2. Kiểm tra ô B2 và F2 có cùng hàng, tránh tham chiếu nhầm dòng.
3. Dùng fill handle kéo công thức từ F2 xuống F193. Mỗi hàng sẽ tham chiếu nhiệt độ cùng hàng; kiểm tra vài hàng cuối để chắc công thức đã được sao chép.
4. Để đổi tốc độ gió, nhập `=CONVERT(D2, "mph", "m/s")` tại H2 rồi kéo xuống các dòng cần thiết.
5. Đối chiếu một kết quả bằng công cụ chuyển đổi đơn vị độc lập. Nếu hai kết quả lệch, kiểm tra mã đơn vị, dấu ngoặc kép, ô đầu vào và công thức trước khi tiếp tục.
6. Nếu cần một bản kết quả tĩnh ở G2, sao chép F2, chọn G2, rồi chọn Paste special > Paste values only. Xem thanh công thức của G2: ô phải hiện một con số chứ không còn bắt đầu bằng `=CONVERT`.

Các cột F và H là kết quả chuyển đổi có thể cập nhật khi dữ liệu gốc đổi. Cột G trong ví dụ là bản cố định. Hãy đặt tiêu đề cột mô tả đơn vị để người khác không nhầm °F với °C hoặc mph với m/s.

## 8. Thực hành

Một bảng phim có ngày phát hành ở cột A, ngân sách USD ở cột M và doanh thu phòng vé USD ở cột N. Một số ngày đang lưu thành văn bản. Dữ liệu thời tiết riêng có nhiệt độ Fahrenheit ở B2 và tốc độ gió mph ở D2. Hãy mô tả cách chuẩn bị dữ liệu và viết công thức đổi hai đơn vị. Sau đó giải thích cách lưu một kết quả chuyển đổi thành giá trị cố định.

- [ ] Nêu rủi ro khi sắp xếp ngày dạng văn bản.
- [ ] Chọn định dạng phù hợp cho M và N, đồng thời nêu giới hạn của việc định dạng tiền tệ.
- [ ] Viết công thức Celsius tại F2 và tốc độ m/s tại H2.
- [ ] Mô tả thao tác sao chép công thức xuống cột và dán giá trị cố định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ngày văn bản có thể xếp theo chữ thay vì theo thời gian, nên cần chuyển chúng thành giá trị ngày thực trước khi sắp xếp. Định dạng M và N là tiền tệ để hiển thị rõ các số USD; thao tác này không quy đổi USD sang GBP nếu có dòng dùng bảng Anh.

Tại F2 nhập `=CONVERT(B2, "F", "C")`; tại H2 nhập `=CONVERT(D2, "mph", "m/s")`. Kéo fill handle xuống các hàng cần xử lý rồi kiểm tra vài kết quả bằng công cụ độc lập. Để cố định một kết quả, sao chép ô công thức, chọn ô đích và dùng Paste special > Paste values only. Ô đích sẽ giữ giá trị hiện tại mà không còn công thức.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định dạng tiền tệ với quy đổi tiền** — ký hiệu $ hoặc £ chỉ trình bày loại tiền; muốn so sánh cần quy đổi theo tỷ giá.
- **Nhầm ngày dạng văn bản với giá trị ngày** — chuỗi trông giống ngày có thể vẫn xếp theo chữ; kiểm tra kiểu dữ liệu rồi chuyển đổi.
- **Nhầm định dạng hiển thị với đổi đơn vị** — số chữ số hoặc ký hiệu có thể đổi nhưng giá trị đơn vị chưa đổi; dùng CONVERT cho đơn vị đo phù hợp.
- **Nhầm dán giá trị với giữ công thức** — Paste values only bỏ công thức và không tự cập nhật khi nguồn đổi; chỉ dùng khi muốn cố định kết quả.

## 10. Giải thích bằng lời của bạn

1. Vì sao kiểu dữ liệu đúng giúp việc sắp xếp và phân tích đáng tin hơn?
2. Hãy giải thích sự khác nhau giữa định dạng tiền tệ và quy đổi tiền.
3. Một công thức CONVERT có những thành phần nào?
4. Khi nào nên dùng Paste values only, và điều gì thay đổi sau thao tác đó?

## 11. Câu hỏi ôn tập

### Câu 1

Một cột ngày tháng bị lưu dưới dạng văn bản. Rủi ro nào có thể xảy ra khi sắp xếp?

A. Ngày luôn được xếp theo thời gian chính xác  
B. Các ô văn bản bị tự động xóa  
C. Ngày có thể được xếp theo thứ tự chữ  
D. Mọi ngày tự đổi sang phần trăm  

**Đáp án:** C. **Giải thích:** Khi ngày được hiểu là văn bản, bảng tính có thể sắp xếp theo ký tự. A giả định dữ liệu đã là ngày; B và D không phải tác động của việc lưu kiểu văn bản.

### Câu 2

Bạn cần đổi nhiệt độ Fahrenheit ở B2 sang Celsius. Công thức nào phù hợp?

A. `=CONVERT(B2, "F", "C")`  
B. `=CONVERT(B2, "C", "F")`  
C. `=CONVERT("F", B2, "C")`  
D. Định dạng B2 thành tiền tệ  

**Đáp án:** A. **Giải thích:** Công thức nhận giá trị, đơn vị nguồn rồi đơn vị đích. B đổi theo chiều ngược lại; C đặt sai thứ tự đối số; D chỉ đổi cách trình bày.

### Câu 3

Cột M và N chứa ngân sách và doanh thu đều tính bằng USD. Thao tác nào giúp trình bày chúng như tiền tệ?

A. Dùng Paste values only  
B. Chọn định dạng tiền tệ từ thanh công cụ  
C. Dùng CONVERT với đơn vị "USD" sang "GBP"  
D. Sắp xếp giảm dần  

**Đáp án:** B. **Giải thích:** Định dạng tiền tệ hiển thị số theo cách dễ đọc. A bỏ công thức, C dùng sai hàm cho quy đổi tiền, D chỉ đổi thứ tự hàng.

### Câu 4

Trong bảng thời tiết, công thức `=CONVERT(D2, "mph", "m/s")` làm gì? (chọn nhiều)

A. Đọc giá trị tốc độ ở D2  
B. Chuyển từ mph sang m/s  
C. Đổi giá trị thành tiền  
D. Có thể sao chép xuống các hàng khác bằng fill handle  

**Đáp án:** A, B, D. **Giải thích:** Công thức lấy D2 và đổi đơn vị tốc độ; fill handle sao chép công thức xuống các dòng. C sai vì đây không phải chuyển đổi tiền tệ.

### Câu 5

Khi dán công thức bằng Paste special > Paste values only, ô đích vẫn tự tính lại khi ô tham chiếu thay đổi. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dán giá trị chỉ giữ kết quả hiện có, không giữ công thức liên kết để tự tính lại. A mô tả hành vi của công thức được giữ nguyên.

### Câu 6

Vì sao chọn định dạng tiền tệ không đủ để so sánh trực tiếp giá trị USD với GBP?

A. Hai loại tiền không thể lưu trong bảng tính  
B. Định dạng tiền tệ làm mất phần thập phân  
C. Ký hiệu hiển thị không quy đổi giá trị theo tỷ giá  
D. CONVERT luôn đổi mọi loại tiền  

**Đáp án:** C. **Giải thích:** Định dạng thay đổi cách trình bày; quy đổi tiền cần tỷ giá và thời điểm áp dụng. A, B không đúng, còn D gán cho CONVERT khả năng không phù hợp.

### Câu 7

Hãy nêu một quy trình ngắn để tạo và cố định kết quả nhiệt độ Celsius từ dữ liệu Fahrenheit trong bảng tính.

**Đáp án:** Nhập `=CONVERT(B2, "F", "C")` tại ô kết quả rồi dùng fill handle để sao chép xuống các hàng cần thiết. Khi cần giá trị không còn phụ thuộc công thức, sao chép ô kết quả và dùng Paste special > Paste values only tại ô đích.

## 12. Tóm tắt kiến thức

- Kiểu dữ liệu đúng giúp bảng tính sắp xếp và xử lý giá trị theo ý nghĩa thực.
- Định dạng chỉ thay đổi cách trình bày; cần phân biệt nó với chuyển đổi đơn vị.
- CONVERT có thể đổi các đơn vị đo phù hợp như Fahrenheit sang Celsius hoặc mph sang m/s.
- Giữ cột gốc, tạo cột kết quả mới và kiểm tra một vài dòng sau khi sao chép công thức.
- Paste values only thay công thức bằng kết quả hiện tại; quy đổi USD/GBP cần tỷ giá riêng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính](./02-chuyen-doi-chuoi-ngay-so-phan-tram-va-ket-hop-cot.md) để thực hành xử lý các kiểu dữ liệu phổ biến trong bảng tính.
