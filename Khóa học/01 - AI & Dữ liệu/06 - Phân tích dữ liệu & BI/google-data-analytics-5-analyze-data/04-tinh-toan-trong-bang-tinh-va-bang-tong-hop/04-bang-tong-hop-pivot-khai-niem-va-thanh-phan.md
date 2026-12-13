---
id: "gda-analyze--29"
title: "Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích"
description: "Giải thích cách bảng tổng hợp tổ chức dữ liệu bằng Rows, Columns, Values và Filters để trả lời câu hỏi phân tích."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tong-hop", "bang-tinh"]
objectives:
  - "Giải thích bảng tổng hợp dùng để làm gì và nêu các lợi ích trong phân tích."
  - "Phân biệt vai trò của Rows, Columns, Values và Filters."
  - "Mô tả các bước tạo bảng tổng hợp từ dữ liệu nguồn."
  - "Chọn trường phù hợp cho bốn khu vực để trả lời một câu hỏi dữ liệu."
prerequisites:
  - "SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận"
assessment: true
---

# Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích

> [!SUMMARY] Tóm tắt nhanh
> Bảng tổng hợp giúp sắp xếp, nhóm, đếm, tính tổng hoặc tính trung bình dữ liệu mà không cần tự viết nhiều công thức. Bài này phân biệt bốn khu vực Rows, Columns, Values và Filters để bạn biết cách biến một câu hỏi thành bản tóm tắt có thể đọc được.

## 1. Tổng quan

Một bảng dữ liệu có thể chứa hàng nghìn dòng, trong khi câu hỏi phân tích thường rất cụ thể: doanh thu theo năm là bao nhiêu, mỗi nhóm có bao nhiêu bản ghi, hay xu hướng thay đổi ra sao? **Pivot table** (bảng tổng hợp) giúp rút gọn dữ liệu thành các nhóm và phép tính phù hợp. Bạn có thể đổi cách bố trí trường để xem dữ liệu từ nhiều góc độ mà không làm thay đổi bảng dữ liệu gốc. Trong Module 4, bài này đặt nền tảng cho phần thực hành phân tích doanh thu phim theo năm.

## 2. Mục tiêu học tập

- [ ] Giải thích bảng tổng hợp dùng để làm gì và nêu các lợi ích trong phân tích.
- [ ] Phân biệt vai trò của Rows, Columns, Values và Filters.
- [ ] Mô tả các bước tạo bảng tổng hợp từ dữ liệu nguồn.
- [ ] Chọn trường phù hợp cho bốn khu vực để trả lời một câu hỏi dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên đọc [SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận](./03-sumproduct-va-tinh-loi-nhuan.md). Bài trước cho thấy cách tính trên các mảng dữ liệu; bài này chuyển sang cách nhóm và tổng hợp nhiều dòng bằng giao diện bảng tính.

Hãy nhớ rằng mỗi hàng trong bảng dữ liệu thường mô tả một quan sát, còn mỗi cột là một trường như ngày phát hành hoặc doanh thu. Một phép tổng hợp cần xác định rõ hai điều: muốn chia dữ liệu thành nhóm nào và muốn đo lường chỉ số nào.

## 4. Thử đoán trước

1. Nếu muốn xem doanh thu phòng vé theo năm phát hành, trường nào nên đặt làm nhóm hàng?
2. Trong bảng tổng hợp, khu vực nào tính tổng hoặc trung bình doanh thu?
3. Nếu chỉ muốn phân tích phim có doanh thu dưới 10 triệu đô la, khu vực nào giúp giới hạn dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Bảng tổng hợp giải quyết vấn đề gì?

Bảng tổng hợp sắp xếp, tái tổ chức, nhóm, đếm, tổng hợp hoặc tính trung bình dữ liệu trong bảng tính. Thay vì đọc từng dòng, người phân tích tạo một bản tóm tắt để trả lời câu hỏi. Chẳng hạn, danh sách phim có thể được nhóm theo năm phát hành rồi tính tổng doanh thu cho mỗi năm.

Bảng tổng hợp cũng hỗ trợ sắp xếp theo thứ tự cần thiết và trình bày kết quả gọn, dễ hiểu. Nó giúp phân tích dữ liệu trực quan, phát hiện xu hướng hoặc mẫu hình, so sánh chỉ số và nhanh chóng tạo báo cáo từ tập dữ liệu lớn.

### 5.2. Bốn thành phần chính

Bốn khu vực điều khiển cách bảng tổng hợp nhóm, hiển thị, tính toán và giới hạn dữ liệu.

| Thành phần | Vai trò | Ví dụ với dữ liệu phim |
|---|---|---|
| **Rows** (hàng) | Nhóm các bản ghi thành các nhãn hàng | Ngày phát hành được nhóm theo năm |
| **Columns** (cột) | Chia nhóm và hiển thị các nhãn theo chiều cột | Một trường phân loại tạo các cột so sánh |
| **Values** (giá trị) | Tính toán hoặc đếm trường cần đo lường | Tổng, trung bình hoặc số lượng doanh thu phòng vé |
| **Filters** (bộ lọc) | Chỉ giữ các bản ghi thỏa tiêu chí | Phim có doanh thu dưới 10 triệu đô la |

### 5.3. Rows và Columns tạo cấu trúc nhóm

**Rows** (hàng) dùng để sắp xếp và nhóm dữ liệu theo chiều ngang. Ví dụ, trường ngày phát hành có thể được nhóm theo năm. Mỗi năm xuất hiện thành một hàng, giúp người đọc so sánh các giai đoạn.

**Columns** (cột) tổ chức kết quả theo chiều dọc. Trường đưa vào khu vực này có thể đến từ dữ liệu gốc hoặc là giá trị phân nhóm được tạo khi tổng hợp. Nếu Rows là năm phát hành, Columns có thể chia kết quả theo một phân loại khác để các nhóm nằm cạnh nhau.

### 5.4. Values và phép tính

**Values** (giá trị) là nơi đặt trường cần đo lường và chọn cách tính. Tùy câu hỏi, bảng tính có thể tính **SUM** (tổng), **AVERAGE** (trung bình), **COUNT** (đếm) và các phép tổng hợp khác. Với doanh thu phòng vé, ba lựa chọn lần lượt trả lời tổng doanh thu, doanh thu trung bình và số giá trị doanh thu được tính.

Một **calculated field** (trường tính toán) là trường được tạo bằng phép tính dựa trên các trường hiện có; nó có thể được dùng để biểu diễn một chỉ số dẫn xuất. Không nên nhầm trường tính toán với phép tổng hợp: một bên xác định giá trị mới từ dữ liệu, bên kia quy định cách gộp các giá trị vào kết quả.

### 5.5. Filters giới hạn phạm vi

**Filters** (bộ lọc) cho phép áp dụng tiêu chí để chỉ phân tích một phần dữ liệu. Ví dụ, lọc danh sách phim để chỉ giữ các phim có doanh thu dưới 10 triệu đô la. Bộ lọc làm thay đổi những bản ghi được đưa vào phần tóm tắt; nó không tự tính chỉ số.

### 5.6. Quy trình tạo bảng tổng hợp

Chọn vùng dữ liệu nguồn, vào **Insert → Pivot table** (Chèn → Bảng tổng hợp), rồi kéo thả trường vào Rows, Columns, Values hoặc Filters. Sau đó kiểm tra xem nhóm, phép tính và bộ lọc có khớp với câu hỏi phân tích hay không.

```mermaid
flowchart LR
A["Chọn dữ liệu nguồn"] --> B["Insert Pivot table"]
B --> C["Đặt trường vào bốn khu vực"]
C --> D["Kiểm tra kết quả với câu hỏi"]
```

## 6. Giải thích chi tiết

Điểm mạnh của bảng tổng hợp là khả năng xem dữ liệu theo nhiều cách. Một trường có thể được đặt ở Rows trong một cách nhìn, rồi chuyển sang Columns ở cách nhìn khác. Thay đổi bố cục giúp so sánh nhóm, tìm mẫu hình và xem xu hướng mà không cần dựng lại bảng dữ liệu ban đầu. Khi làm báo cáo, kết quả tóm tắt cũng dễ chia sẻ với các bên liên quan hơn một danh sách dài.

Bảng tổng hợp hữu ích khi câu hỏi yêu cầu nhóm dữ liệu và tính một chỉ số: tổng doanh thu theo năm, số giao dịch theo khu vực, hoặc trung bình điểm theo loại sản phẩm. Nó xử lý nhanh tập dữ liệu lớn bằng cách áp dụng phép tổng hợp lên các nhóm, từ đó hỗ trợ trả lời câu hỏi cụ thể và tạo báo cáo.

> [!TIP] Chọn khu vực
> Hãy diễn đạt câu hỏi thành ba phần: nhóm theo gì, muốn đo gì, và có cần giới hạn dữ liệu không. Nhóm thường vào Rows hoặc Columns, chỉ số vào Values, tiêu chí lọc vào Filters.

> [!WARNING] Kiểm tra dữ liệu
> Bảng tổng hợp làm rõ cấu trúc dữ liệu nhưng không tự bảo đảm dữ liệu đầu vào đúng. Nếu doanh thu bị lưu dưới dạng văn bản hoặc ngày phát hành không nhất quán, nhóm và phép tính có thể cho kết quả sai hoặc thiếu. Hãy kiểm tra kiểu dữ liệu và phạm vi nguồn trước khi kết luận.

Cần phân biệt bộ lọc báo cáo với nhóm hiển thị. Một năm trong Rows vẫn là một nhóm được trình bày; bộ lọc doanh thu dưới ngưỡng mới quyết định bản ghi nào được tính. Tương tự, COUNT đếm giá trị hoặc bản ghi theo cấu hình của bảng tính, nên cần kiểm tra cách xử lý ô trống và trường được chọn.

Bảng tổng hợp trả lời câu hỏi theo trường và phép tính đã cấu hình. Nó không tự giải thích nguyên nhân của một xu hướng, và kết quả không nên được xem là bằng chứng nhân quả. Người phân tích vẫn cần kiểm tra dữ liệu, xác định cách tính phù hợp và diễn giải kết quả trong bối cảnh.

## 7. Ví dụ minh họa

Giả sử bạn có bảng phim với các trường Ngày phát hành và Doanh thu phòng vé. Bạn muốn xem tổng doanh thu theo năm, đồng thời chỉ xét những phim có doanh thu dưới 10 triệu đô la.

1. **Chọn dữ liệu nguồn:** chọn toàn bộ bảng, gồm hàng tiêu đề và các dòng phim. Như vậy các trường cần dùng đều nằm trong phạm vi tổng hợp.
2. **Tạo bảng:** chọn Insert → Pivot table. Bảng tính tạo một bảng tổng hợp mới để cấu hình.
3. **Đặt Rows:** đưa Ngày phát hành vào Rows và nhóm ngày theo năm. Mỗi hàng đại diện cho một năm thay vì một ngày riêng lẻ.
4. **Đặt Values:** đưa Doanh thu phòng vé vào Values và chọn SUM. Kết quả là tổng doanh thu của các phim trong mỗi năm.
5. **Đặt Filters:** thêm Doanh thu phòng vé và chọn điều kiện nhỏ hơn 10 triệu đô la. Lúc này tổng chỉ tính những phim thỏa tiêu chí.
6. **Đọc và kiểm tra:** so sánh tổng giữa các năm, rồi xác nhận bộ lọc áp dụng đúng và phép tính là SUM. Nếu muốn trả lời câu hỏi khác, có thể đổi SUM thành AVERAGE hoặc COUNT.

Ví dụ này cũng cho thấy một bảng tổng hợp có thể phục vụ nhiều câu hỏi. SUM trả lời tổng doanh thu; AVERAGE cho biết mức trung bình; COUNT cho biết số lượng giá trị doanh thu được tính. Các con số trả lời các khía cạnh khác nhau, nên cần chọn theo câu hỏi.

## 8. Thực hành

Bạn có bảng dữ liệu gồm Ngày phát hành, Thể loại và Doanh thu phòng vé. Hãy thiết kế bảng tổng hợp để tính doanh thu trung bình theo năm phát hành, chỉ với các phim có doanh thu dưới 10 triệu đô la. Ghi rõ trường đặt vào từng khu vực và vì sao.

- [ ] Chọn dữ liệu nguồn có đủ tiêu đề và bản ghi.
- [ ] Đưa Ngày phát hành vào khu vực nhóm theo năm.
- [ ] Đưa Doanh thu phòng vé vào Values và chọn phép tính phù hợp.
- [ ] Đặt tiêu chí doanh thu dưới 10 triệu đô la vào Filters.
- [ ] Nêu kết quả bảng sẽ giúp trả lời câu hỏi nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đưa Ngày phát hành vào Rows và nhóm theo năm. Đặt Doanh thu phòng vé vào Values, đổi phép tính thành AVERAGE, rồi đặt cùng trường doanh thu vào Filters với điều kiện nhỏ hơn 10 triệu đô la. Kết quả cho biết doanh thu trung bình theo năm trong tập phim đã lọc. Thể loại chưa cần dùng nếu câu hỏi không yêu cầu so sánh theo thể loại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Rows với Values** — Rows tạo nhóm hiển thị; Values tính toán hoặc đếm trường trong từng nhóm.
- **Nhầm Columns với bộ lọc** — Columns chia kết quả thành các nhóm theo chiều cột; Filters loại bản ghi không thỏa tiêu chí.
- **Nhầm SUM với AVERAGE** — SUM cộng các giá trị; AVERAGE tính trung bình. Chọn phép tính dựa trên câu hỏi.
- **Nhầm bảng tổng hợp với bước làm sạch dữ liệu** — Bảng tổng hợp tổ chức và tóm tắt dữ liệu; nó không tự sửa dữ liệu sai kiểu hoặc không nhất quán.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bảng tổng hợp là gì và nó giúp gì khi bảng dữ liệu có nhiều dòng.
2. Hãy mô tả khác biệt giữa Rows, Columns, Values và Filters bằng một ví dụ.
3. Hãy nêu các bước tạo bảng tổng hợp từ bảng dữ liệu nguồn.
4. Hãy giải thích khi nào nên dùng SUM, AVERAGE hoặc COUNT trong Values.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn nhóm các phim theo năm phát hành để mỗi năm hiển thị thành một hàng. Trường Ngày phát hành nên được đặt ở đâu?

A. Filters  
B. Rows  
C. Values  
D. Columns  

**Đáp án:** B. **Giải thích:** Rows tạo các nhóm hàng, ở đây là các năm phát hành. Filters chỉ giới hạn dữ liệu, Values tính toán, còn Columns tạo nhóm theo chiều cột.

### Câu 2

Bạn muốn tính tổng doanh thu phòng vé của từng nhóm phim. Nên chọn cấu hình nào?

A. Đặt doanh thu vào Values và chọn SUM  
B. Đặt doanh thu vào Rows và chọn COUNT  
C. Đặt doanh thu vào Filters và chọn AVERAGE  
D. Đặt doanh thu vào Columns và chọn năm  

**Đáp án:** A. **Giải thích:** Values chứa chỉ số cần tính và SUM cộng doanh thu trong từng nhóm. Các lựa chọn khác không cấu hình phép tính tổng theo đúng vai trò.

### Câu 3

Khu vực nào dùng để chỉ giữ các phim có doanh thu dưới 10 triệu đô la?

A. Rows  
B. Columns  
C. Values  
D. Filters  

**Đáp án:** D. **Giải thích:** Filters áp dụng tiêu chí để giới hạn bản ghi được phân tích. Rows và Columns tạo nhóm, còn Values tính chỉ số.

### Câu 4

Bạn muốn chia kết quả thành các cột theo một trường phân loại để dễ so sánh giữa các nhóm. Khu vực nào phù hợp nhất?

A. Values  
B. Filters  
C. Columns  
D. Rows  

**Đáp án:** C. **Giải thích:** Columns hiển thị các nhóm theo chiều cột. Values dùng tính toán, Filters giới hạn dữ liệu và Rows tạo nhãn nhóm theo hàng.

### Câu 5

Một trường tính toán trong bảng tổng hợp có vai trò gì? (chọn một)

A. Tạo giá trị mới dựa trên phép tính từ các trường hiện có  
B. Luôn xóa các hàng có ô trống khỏi dữ liệu nguồn  
C. Chỉ đổi màu các nhóm trong bảng kết quả  
D. Thay thế hoàn toàn khu vực Rows  

**Đáp án:** A. **Giải thích:** Trường tính toán biểu diễn giá trị dẫn xuất từ các trường hiện có. Nó không tự làm sạch dữ liệu, chỉ định dạng màu hay thay thế chức năng nhóm của Rows.

### Câu 6

Đúng hay sai: Bảng tổng hợp có thể giúp tóm tắt dữ liệu và xem dữ liệu từ nhiều góc độ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Có thể đổi cách bố trí nhóm và phép tính để xem các khía cạnh khác nhau, đồng thời tóm tắt dữ liệu để trả lời câu hỏi.

### Câu 7

Bạn muốn phân tích doanh thu phòng vé theo năm phát hành. (chọn nhiều) Những cấu hình nào phù hợp với mục đích đó?

A. Đặt Ngày phát hành vào Rows và nhóm theo năm  
B. Đặt Doanh thu phòng vé vào Values và chọn SUM  
C. Đặt Doanh thu phòng vé vào Filters để tính tổng theo năm  
D. Đặt Ngày phát hành vào Values để tạo nhãn năm  

**Đáp án:** A, B. **Giải thích:** Rows nhóm phim theo năm phát hành, còn Values với SUM tính tổng doanh thu trong mỗi năm. Filters chỉ giới hạn bản ghi; đặt ngày vào Values không tạo nhãn nhóm năm.

### Câu 8

Nêu ba bước cơ bản để tạo bảng tổng hợp trong bảng tính.

**Đáp án:** Chọn dữ liệu nguồn, vào Insert → Pivot table, rồi kéo thả các trường vào Rows, Columns, Values hoặc Filters. Cuối cùng kiểm tra cấu hình có phù hợp câu hỏi hay không.

## 12. Tóm tắt kiến thức

- Bảng tổng hợp tái tổ chức, nhóm, đếm và tính toán dữ liệu để trả lời câu hỏi cụ thể.
- Rows tạo nhóm theo hàng; Columns tạo nhóm theo cột.
- Values chứa chỉ số cần đo và phép tính như SUM, AVERAGE hoặc COUNT.
- Filters giới hạn bản ghi được đưa vào kết quả theo tiêu chí.
- Quy trình cơ bản là chọn dữ liệu, tạo Pivot table, đặt trường vào các khu vực và kiểm tra kết quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết](./05-thuc-hanh-pivot-doanh-thu-phim-theo-nam.md) sẽ giúp bạn áp dụng bốn thành phần vào một câu hỏi phân tích thực tế.
