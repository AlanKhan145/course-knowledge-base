---
id: "gda-analyze--30"
title: "Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết"
description: "Bạn sẽ tạo bảng tổng hợp doanh thu phim theo năm, đọc các chỉ số và kiểm tra giả thuyết về phim doanh thu thấp."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "pivot-table", "doanh-thu-phim"]
objectives:
  - "Tạo bảng tổng hợp từ vùng dữ liệu xác định và nhóm ngày phát hành theo năm."
  - "Tính và phân biệt tổng doanh thu, doanh thu trung bình và số phim mỗi năm."
  - "Tính tỷ lệ phim có doanh thu dưới ngưỡng trong một năm."
  - "Diễn giải kết quả và nêu giới hạn của nhận xét dựa trên bảng tổng hợp."
prerequisites:
  - "Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích"
assessment: true
---

# Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tổng hợp doanh thu phim theo năm phát hành, rồi dùng số phim doanh thu thấp để xem xét một nhận xét về năm 2015. Tách rõ tổng, trung bình, số lượng và tỷ lệ giúp tránh kết luận chỉ từ một con số.

## 1. Tổng quan

Một bảng dữ liệu phim có thể chứa hàng trăm bản ghi, nhưng câu hỏi phân tích thường tập trung vào một nhóm: doanh thu theo năm phát hành. Bảng tổng hợp giúp rút gọn dữ liệu để so sánh tổng doanh thu, doanh thu trung bình mỗi phim và số phim theo từng năm. Sau đó, ta có thể kiểm tra nhận xét rằng năm 2015 có nhiều phim nhưng doanh thu trung bình thấp. Đây là bài thực hành áp dụng khái niệm bảng tổng hợp vừa học, đồng thời nhắc ta rằng một mẫu hình quan sát được chưa tự nó giải thích nguyên nhân.

## 2. Mục tiêu học tập

- [ ] Tạo bảng tổng hợp từ vùng A1:N509 và nhóm ngày phát hành theo năm.
- [ ] Phân biệt tổng doanh thu, doanh thu trung bình và số phim.
- [ ] Tính tỷ lệ phim có doanh thu dưới 10 triệu đô la.
- [ ] Đánh giá nhận xét về năm 2015 mà không khẳng định quá mức.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích](./04-bang-tong-hop-pivot-khai-niem-va-thanh-phan.md). Nhớ rằng bảng tổng hợp tổ chức dữ liệu theo trường hàng, cột, giá trị và bộ lọc; phép tổng hợp phải phù hợp với câu hỏi. Ngày phát hành cần được nhận diện là kiểu ngày để có thể nhóm theo năm, còn doanh thu phải là giá trị số để tính tổng và trung bình.

## 4. Thử đoán trước

1. Nếu một năm có nhiều phim hơn năm khác, tổng doanh thu cao hơn có nhất thiết có nghĩa mỗi phim kiếm được nhiều hơn không?
2. Muốn kiểm tra tỷ lệ phim dưới 10 triệu đô la, cần biết những số lượng nào?
3. Có thể kết luận rằng số lượng phim gây ra doanh thu trung bình thấp chỉ từ một bảng tổng hợp không?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn bị trường dữ liệu

Bài tập dùng vùng dữ liệu A1:N509. Trường ngày phát hành nằm ở cột B; trường doanh thu phòng vé nằm ở cột N. Hàng đầu tiên thường chứa tiêu đề, nên cần kiểm tra tên trường và kiểu dữ liệu trước khi tạo bảng. Nếu ngày đang ở dạng văn bản hoặc doanh thu có ký hiệu tiền tệ khiến bảng tính hiểu là chuỗi, phép nhóm hoặc phép tính có thể không hoạt động như mong muốn.

### 5.2. Tạo bảng và nhóm theo năm

Tạo bảng tổng hợp từ A1:N509 trên một sheet mới, đặt tên sheet là `revenue`. Thêm ngày phát hành làm trường hàng, rồi dùng tính năng nhóm theo năm (Group by Year). Kết quả sẽ có một hàng cho mỗi năm thay vì một hàng cho từng ngày.

### 5.3. Chọn phép tính phù hợp

Với doanh thu phòng vé, dùng SUM để tính tổng doanh thu của các phim trong năm và AVERAGE để tính doanh thu trung bình mỗi phim. Đếm phim bằng COUNT trên trường doanh thu dạng số, hoặc dùng phép đếm bản ghi phù hợp trong công cụ. Cần kiểm tra dữ liệu thiếu: COUNT trên cột doanh thu thường chỉ đếm ô số, nên phim thiếu doanh thu có thể không được tính như một phim có giá trị.

| Chỉ số | Câu hỏi trả lời | Cách đọc |
|---|---|---|
| SUM doanh thu | Tổng doanh thu nhóm là bao nhiêu? | Nhạy với số phim trong nhóm |
| AVERAGE doanh thu | Mỗi phim trung bình thu bao nhiêu? | So sánh mức trung bình giữa các năm |
| COUNT phim | Có bao nhiêu phim được tính? | Kiểm tra quy mô nhóm |
| Tỷ lệ doanh thu thấp | Bao nhiêu phần trăm phim dưới ngưỡng? | Tỷ trọng phim thấp trong nhóm |

### 5.4. Từ nhận xét đến phép kiểm tra

Nhận xét cần xem xét là: năm 2015 có nhiều phim nhưng doanh thu trung bình thấp. Bảng tổng hợp có thể kiểm tra hai vế riêng biệt: số lượng phim trong năm và trung bình doanh thu. Để xem mức độ phổ biến của doanh thu thấp, lọc các phim có doanh thu dưới 10 triệu đô la, đếm số phim đó, rồi chia cho tổng số phim có doanh thu hợp lệ trong năm.

Công thức khái niệm là: tỷ lệ phim doanh thu thấp = số phim có doanh thu dưới 10 triệu / tổng số phim có doanh thu hợp lệ × 100%.

### 5.5. Quy trình nhìn nhanh

```mermaid
flowchart LR
  A["Chọn vùng A1:N509"] --> B["Tạo sheet revenue"]
  B --> C["Nhóm ngày phát hành theo năm"]
  C --> D["Tính tổng trung bình và số phim"]
  D --> E["Lọc doanh thu dưới 10 triệu"]
  E --> F["Tính tỷ lệ và diễn giải"]
```

## 6. Giải thích chi tiết

Tổng doanh thu và doanh thu trung bình có thể kể hai câu chuyện khác nhau. Một năm có nhiều phim có thể đạt tổng doanh thu lớn dù doanh thu trung bình mỗi phim không cao. Vì vậy, cần đọc COUNT cùng với SUM và AVERAGE; nếu chỉ xem SUM, quy mô nhóm dễ bị nhầm với hiệu quả trung bình.

Tỷ lệ dưới ngưỡng bổ sung một góc nhìn khác. Trung bình có thể bị kéo lên bởi một vài phim doanh thu rất cao, trong khi tỷ lệ cho biết bao nhiêu phim nằm dưới mốc 10 triệu đô la. Tuy vậy, ngưỡng này chỉ là cách phân loại phục vụ câu hỏi; nó không tự chứng minh một phim thành công hay thất bại theo tiêu chí kinh doanh nào khác.

> [!TIP] Kiểm tra mẫu số
> Khi tính tỷ lệ, dùng tổng số phim có doanh thu hợp lệ trong cùng năm làm mẫu số. Ghi rõ cách xử lý ô doanh thu trống để tử số và mẫu số cùng phản ánh một tập phim.

> [!WARNING] Cẩn thận khi kết luận
> Bảng tổng hợp mô tả sự khác biệt giữa các năm, nhưng không cho biết nguyên nhân. Ngân sách, thể loại, thị trường phát hành và nhiều yếu tố khác có thể liên quan; không thể quy nguyên nhân cho số lượng phim chỉ từ các chỉ số này.

Nếu công cụ bảng tính không hỗ trợ lọc điều kiện trực tiếp trong bảng tổng hợp, có thể tạo cột phụ đánh dấu doanh thu dưới 10 triệu hoặc lọc bảng dữ liệu gốc rồi đếm. Dù dùng cách nào, cần đảm bảo bộ lọc chỉ áp dụng cho đúng năm và không làm thay đổi mẫu số ngoài ý muốn. Nếu có doanh thu bằng đúng 10 triệu, điều kiện “dưới 10 triệu” không bao gồm giá trị đó.

## 7. Ví dụ minh họa

Ví dụ minh họa: bảng nhỏ dưới đây là số liệu giả định, không phải kết quả của bộ dữ liệu A1:N509. Giả sử có ba phim trong một năm với doanh thu lần lượt là 5 triệu, 15 triệu và 40 triệu đô la.

| Phim giả định | Doanh thu (triệu đô la) | Dưới 10 triệu? |
|---|---:|---|
| Phim A | 5 | Có |
| Phim B | 15 | Không |
| Phim C | 40 | Không |

Bước 1: tính tổng doanh thu: 5 + 15 + 40 = 60 triệu đô la. Đây là tổng của cả ba phim.

Bước 2: tính doanh thu trung bình: 60 ÷ 3 = 20 triệu đô la mỗi phim. Mẫu số là ba phim có doanh thu hợp lệ.

Bước 3: đếm phim dưới 10 triệu. Chỉ Phim A thỏa điều kiện, nên số phim doanh thu thấp là 1.

Bước 4: tính tỷ lệ: 1 ÷ 3 × 100% = 33,3% (làm tròn đến một chữ số thập phân). Có thể diễn đạt: trong nhóm giả định này, một phần ba số phim có doanh thu dưới 10 triệu đô la.

Nếu áp dụng vào dữ liệu phim thực tế, hãy thay các số giả định bằng kết quả đã tính từ bảng. Khi đánh giá năm 2015, so sánh số phim và doanh thu trung bình với các năm khác, đồng thời kiểm tra tỷ lệ dưới ngưỡng. Không suy ra rằng năm 2015 chắc chắn có tỷ lệ thấp hoặc trung bình thấp hơn nếu chưa đọc các kết quả thực tế.

## 8. Thực hành

Dùng bảng phim có vùng dữ liệu A1:N509. Ngày phát hành ở cột B, doanh thu phòng vé ở cột N. Hãy tạo sheet `revenue`, nhóm theo năm và lập các chỉ số tổng doanh thu, trung bình doanh thu, số phim có doanh thu hợp lệ. Sau đó kiểm tra năm 2015 và tính tỷ lệ phim có doanh thu dưới 10 triệu đô la.

- [ ] Xác nhận cột B được nhận diện là ngày và cột N là số.
- [ ] Tạo bảng tổng hợp từ A1:N509 trên sheet mới tên `revenue`.
- [ ] Nhóm ngày phát hành theo năm.
- [ ] Thêm SUM và AVERAGE cho doanh thu, cùng số phim có doanh thu hợp lệ.
- [ ] Lọc doanh thu dưới 10 triệu đô la trong năm 2015 và đếm số phim.
- [ ] Chia số phim dưới ngưỡng cho tổng số phim có doanh thu hợp lệ của năm 2015.
- [ ] Ghi kết luận mô tả kết quả, không khẳng định nguyên nhân.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cấu hình bảng tổng hợp với ngày phát hành làm hàng đã nhóm theo năm; doanh thu phòng vé làm giá trị với phép SUM và AVERAGE; đếm các giá trị doanh thu hợp lệ để có quy mô nhóm. Với năm 2015, lọc cột doanh thu theo điều kiện nhỏ hơn 10.000.000, đếm số phim còn lại, rồi lấy số đó chia cho tổng số phim có doanh thu hợp lệ năm 2015 và nhân 100%. Kết quả số cụ thể phụ thuộc vào dữ liệu thực tế, nên không thể điền trước từ mô tả bài tập. Kết luận chỉ nên nêu các chỉ số quan sát được.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tổng doanh thu với doanh thu trung bình** — tổng chịu ảnh hưởng của số phim; trung bình là tổng chia số phim có doanh thu hợp lệ.
- **Nhầm số phim với số ô doanh thu** — ô trống có thể khiến phép COUNT không đếm phim đó; cần xác định rõ mẫu số.
- **Nhầm “dưới 10 triệu” với “10 triệu trở xuống”** — điều kiện dưới 10 triệu loại giá trị đúng bằng 10 triệu.
- **Nhầm quan sát với nguyên nhân** — bảng cho biết các chỉ số cùng xuất hiện, không chứng minh yếu tố nào gây ra mức doanh thu.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần xem số phim bên cạnh tổng doanh thu theo năm?
2. Bạn sẽ giải thích AVERAGE doanh thu mỗi phim bằng lời như thế nào?
3. Công thức tỷ lệ phim dưới 10 triệu dùng tử số và mẫu số nào?
4. Vì sao kết quả về năm 2015 không tự chứng minh nguyên nhân doanh thu trung bình thấp?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bảng dữ liệu của bài thực hành, ngày phát hành và doanh thu phòng vé lần lượt nằm ở cột nào?

A. Cột A và cột M  
B. Cột B và cột N  
C. Cột N và cột B  
D. Cột B và cột M  

**Đáp án:** B. **Giải thích:** Ngày phát hành nằm ở cột B và doanh thu phòng vé ở cột N; các phương án khác đổi hoặc thay một trong hai cột.

### Câu 2

Khi muốn tính doanh thu trung bình mỗi phim trong từng năm bằng bảng tổng hợp, nên chọn phép tính nào cho trường doanh thu?

A. SUM  
B. COUNT  
C. AVERAGE  
D. MIN  

**Đáp án:** C. **Giải thích:** AVERAGE tính trung bình. SUM cho tổng, COUNT đếm giá trị số, còn MIN lấy giá trị nhỏ nhất.

### Câu 3

Cách tính nào phù hợp để tìm tỷ lệ phim doanh thu dưới 10 triệu đô la trong một năm? (chọn nhiều)

A. Đếm phim có doanh thu dưới 10 triệu.  
B. Chia tổng doanh thu của năm cho số phim.  
C. Chia số phim dưới ngưỡng cho tổng số phim có doanh thu hợp lệ rồi nhân 100%.  
D. Lấy số phim dưới ngưỡng trừ tổng số phim.  

**Đáp án:** A, C. **Giải thích:** Cần xác định số phim dưới ngưỡng và chia cho tổng số phim có doanh thu hợp lệ. B tính trung bình; D không tạo ra tỷ lệ.

### Câu 4

Muốn nhóm các phim theo năm phát hành trong bảng tổng hợp, trường nào cần được dùng làm hàng và xử lý ra sao?

A. Doanh thu phòng vé, nhóm theo năm  
B. Ngày phát hành, nhóm theo năm  
C. Tên phim, sắp xếp theo bảng chữ cái  
D. Ngày phát hành, nhóm theo tháng  

**Đáp án:** B. **Giải thích:** Dùng ngày phát hành làm trường hàng rồi nhóm theo năm. Các lựa chọn khác không tạo nhóm năm phát hành.

### Câu 5

Một bảng tổng hợp cho thấy năm có nhiều phim cũng có tổng doanh thu cao. Điều đó chứng minh doanh thu trung bình mỗi phim cao hơn. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổng doanh thu có thể cao vì có nhiều phim; cần xem AVERAGE để biết mức trung bình mỗi phim.

### Câu 6

Trong ví dụ giả định có ba phim thu 5, 15 và 40 triệu đô la, tỷ lệ phim dưới 10 triệu là bao nhiêu?

A. 16,7%  
B. 25%  
C. 33,3%  
D. 66,7%  

**Đáp án:** C. **Giải thích:** Có một trong ba phim dưới 10 triệu, nên tỷ lệ là 1 ÷ 3 × 100% = 33,3% khi làm tròn một chữ số thập phân.

### Câu 7

Nêu các bước cần làm để kiểm tra nhận xét rằng năm 2015 có nhiều phim nhưng doanh thu trung bình thấp.

**Đáp án:** Tạo bảng tổng hợp nhóm ngày phát hành theo năm, rồi so sánh số phim và AVERAGE doanh thu của năm 2015 với các năm khác. Có thể tính thêm tỷ lệ phim dưới 10 triệu để mô tả phân bố; các chỉ số này cho thấy mẫu hình nhưng không tự giải thích nguyên nhân.

## 12. Tóm tắt kiến thức

- Chọn vùng A1:N509; ngày phát hành ở cột B và doanh thu phòng vé ở cột N.
- Tạo bảng tổng hợp trên sheet mới tên `revenue`, nhóm ngày phát hành theo năm.
- Dùng SUM, AVERAGE và COUNT để xem tổng doanh thu, trung bình và số phim có doanh thu hợp lệ.
- Tỷ lệ phim dưới 10 triệu bằng số phim dưới ngưỡng chia tổng số phim có doanh thu hợp lệ, nhân 100%.
- Đọc nhiều chỉ số cùng nhau và không xem mô tả là bằng chứng về nguyên nhân.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ](./06-on-tap-module-4.md) để củng cố cách chọn phép tính và diễn giải kết quả tổng hợp.
