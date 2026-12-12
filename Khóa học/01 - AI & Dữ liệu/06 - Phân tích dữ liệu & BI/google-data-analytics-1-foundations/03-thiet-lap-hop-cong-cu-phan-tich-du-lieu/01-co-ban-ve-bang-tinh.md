---
id: "gda-foundations--18"
title: "Cơ bản về bảng tính"
description: "Nhận diện cấu trúc bảng tính, sắp xếp dữ liệu và viết công thức bằng tham chiếu ô."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "cong-thuc"]
objectives:
  - "Giải thích vai trò của ô, hàng, cột và thuộc tính trong bảng tính."
  - "Đọc đúng địa chỉ ô từ chữ cột và số hàng."
  - "Mô tả cách sắp xếp dữ liệu và cách công thức dùng tham chiếu ô."
  - "Vận dụng kiến thức để đọc bảng và chọn thao tác bảng tính phù hợp."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Cơ bản về bảng tính
> [!SUMMARY] Tóm tắt nhanh
> Bảng tính tổ chức dữ liệu thành ô, hàng và cột để con người dễ đọc, tìm kiếm và tính toán. Hiểu địa chỉ ô, tiêu đề và công thức giúp bạn kiểm tra dữ liệu chính xác trước khi chuyển sang SQL.

## 1. Tổng quan
Trong công việc phân tích, dữ liệu thường được nhận hoặc kiểm tra dưới dạng bảng tính. Nếu không hiểu cách bảng được tổ chức, ta dễ đọc nhầm một giá trị hoặc tính toán trên sai cột. Bài này giới thiệu các thành phần cơ bản, cách sắp xếp và cách công thức tham chiếu dữ liệu. Đây là bài đầu của Module 3, nơi bạn thực hành các công cụ trong hộp công cụ phân tích.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của ô, hàng, cột và thuộc tính trong bảng tính.
- [ ] Đọc đúng địa chỉ ô từ chữ cột và số hàng.
- [ ] Mô tả cách sắp xếp dữ liệu và cách công thức dùng tham chiếu ô.
- [ ] Vận dụng kiến thức để đọc bảng và chọn thao tác bảng tính phù hợp.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-the-gioi-du-lieu-tuyet-voi/05-on-tap-module-2.md). Hãy nhớ rằng dữ liệu cần được tổ chức để trả lời câu hỏi, và mỗi công cụ có thế mạnh riêng. Bảng tính phù hợp để xem, sắp xếp và tính toán dữ liệu ở dạng lưới.

## 4. Thử đoán trước
1. Ô C4 nằm ở vị trí nào: cột C hàng 4 hay cột 4 hàng C?
2. Nếu muốn văn bản dài tự xuống dòng trong ô, thao tác sắp xếp có giúp ích không?
3. Vì sao công thức nên tham chiếu ô thay vì gõ lại các số cần tính?

## 5. Kiến thức cốt lõi

### 5.1. Ô, hàng và cột tạo nên lưới dữ liệu
**Spreadsheet** (bảng tính) là công cụ trình bày và xử lý dữ liệu theo lưới. Đơn vị cơ bản là **cell** (ô), nơi lưu một giá trị như chữ, ngày tháng hoặc số. Các ô nằm trên **row** (hàng) ngang và **column** (cột) dọc.

Hàng được đánh số 1, 2, 3…; cột được đặt tên bằng chữ cái A, B, C… Trong phần lớn bảng tính, sau Z tên cột tiếp tục theo tổ hợp chữ như AA. Cách phân biệt này rất hữu ích: hàng là chiều ngang, cột là chiều dọc.

### 5.2. Địa chỉ ô kết hợp cột và hàng
Một ô được gọi tên bằng chữ cột trước, số hàng sau. Vì vậy D3 là giao điểm của cột D và hàng 3. Tham chiếu này giúp xác định chính xác giá trị cần đọc hoặc dùng trong phép tính.

| Thành phần | Hướng trong lưới | Cách đặt tên | Ví dụ |
|---|---|---|---|
| Cột | Dọc | Chữ cái | Cột D |
| Hàng | Ngang | Số | Hàng 3 |
| Ô | Giao điểm | Chữ cột + số hàng | D3 |

### 5.3. Thuộc tính và tiêu đề cho biết dữ liệu nói về gì
**Attribute** (thuộc tính) là đặc điểm hoặc khía cạnh được ghi nhận về dữ liệu. Trong bảng, thuộc tính thường được biểu diễn bằng các cột; hàng đầu thường ghi tên cột, còn gọi là **column name** (tên cột), **column label** (nhãn cột), **header** (tiêu đề) hoặc **header row** (hàng tiêu đề).

Ví dụ, bảng doanh thu hoa có thể có các cột Roses, Irises, Lilies; mỗi tên cho biết một loại hoa. Các hàng Revenue, Expenses, Net profit cho biết chỉ tiêu được ghi nhận. Tùy cấu trúc bảng, thuộc tính có thể nằm ở hàng hoặc cột; điều quan trọng là tiêu đề giúp diễn giải giá trị chứ không phải bản thân giá trị số.

### 5.4. Sắp xếp và định dạng phục vụ những việc khác nhau
Dữ liệu có thể được **sort** (sắp xếp) theo thứ tự chữ cái hoặc theo giá trị số. Chẳng hạn, sắp xếp tên sản phẩm giúp tìm mục theo bảng chữ cái; sắp xếp doanh thu giúp nhận ra giá trị cao hoặc thấp. Cần chọn vùng dữ liệu phù hợp để các hàng liên quan đi cùng nhau.

**Text wrap** (ngắt dòng văn bản) làm văn bản dài hiển thị thành nhiều dòng trong ô, thường khiến chiều cao hàng tăng để chứa nội dung. Nó không lọc hoặc đổi thứ tự dữ liệu. Bộ lọc giúp chỉ hiển thị các hàng thỏa điều kiện; danh sách thả xuống giúp chọn giá trị từ các lựa chọn được thiết lập.

### 5.5. Công thức tính toán bằng tham chiếu ô
**Formula** (công thức) là tập hợp chỉ dẫn dùng dữ liệu trong bảng tính để thực hiện một hành động, thường là phép tính. Công thức thường bắt đầu bằng dấu bằng `=`. Sau dấu bằng, công thức có thể dùng số, toán tử và **cell reference** (tham chiếu ô), chẳng hạn `=B2+C2`.

Tham chiếu ô chỉ rõ công thức đang dùng giá trị nào. Khi dữ liệu thay đổi, bảng tính có thể tính lại kết quả tự động. Vì vậy công thức giống máy tính, nhưng có thể lặp lại phép tính trên nhiều ô và cập nhật theo dữ liệu.

```mermaid
flowchart LR
A["Ô chứa dữ liệu"] --> B["Tham chiếu ô"]
B --> C["Công thức bắt đầu bằng dấu bằng"]
C --> D["Kết quả được tính"]
```

## 6. Giải thích chi tiết
Cấu trúc lưới vừa đơn giản vừa đòi hỏi cẩn thận. Chỉ cần đổi nhầm chữ cột hoặc số hàng, bạn có thể lấy sai dữ liệu. Hãy xác định địa chỉ trước, rồi đọc tiêu đề hàng và cột để hiểu ý nghĩa của con số. Địa chỉ cho biết vị trí; tiêu đề cho biết nội dung.

Thuộc tính có ích vì giúp nhóm và tìm dữ liệu ở các bước phân tích sau này. Nếu một cột được đặt tên rõ như `Revenue`, người đọc biết các giá trị liên quan đến doanh thu. Tên mơ hồ hoặc thiếu tiêu đề khiến dữ liệu khó tham chiếu và dễ bị diễn giải sai. Một bảng thường có các thuộc tính khác nhau như thời gian, địa điểm, loại sản phẩm hoặc chỉ tiêu.

Sắp xếp thay đổi thứ tự hiển thị, không tự sửa giá trị. Khi sắp xếp một cột trong bảng, cần bảo đảm toàn bộ các hàng được sắp xếp cùng nhau; nếu chỉ xáo trộn một cột, quan hệ giữa giá trị và hàng dữ liệu có thể bị phá vỡ. Text wrap chỉ thay đổi cách hiển thị văn bản, không thay đổi nội dung lưu trong ô.

> [!TIP] Mẹo
> Khi đọc ô, hãy đọc tên cột trước rồi số hàng sau. Ví dụ D3 là cột D, hàng 3. Cách nói thành lời này giúp giảm lỗi đảo thứ tự.

> [!WARNING] Cảnh báo
> Không nhầm sắp xếp với lọc. Sắp xếp đổi thứ tự hàng; lọc tạm ẩn những hàng không thỏa điều kiện. Cũng không nhầm ngắt dòng với chỉnh sửa nội dung: text wrap chỉ giúp văn bản hiển thị vừa ô.

Công thức có lợi thế hơn việc tính nhẩm hoặc nhập kết quả cố định khi dữ liệu có thể đổi. Tham chiếu ô giúp công thức gắn với dữ liệu trong bảng. Tuy nhiên, công thức chỉ đáng tin khi tham chiếu đúng ô và dữ liệu đầu vào có ý nghĩa. Hãy kiểm tra kết quả với một vài giá trị đã biết, nhất là khi sao chép công thức hoặc thay đổi cấu trúc bảng.

> [!NOTE] Ghi chú
> Tên cột và cách hiển thị có thể khác nhau giữa các ứng dụng bảng tính. Nguyên tắc về ô, hàng, cột và địa chỉ ô vẫn áp dụng rộng rãi.

## 7. Ví dụ minh họa
Giả sử nhóm bán hoa ghi doanh thu và chi phí trong một bảng. Hàng tiêu đề có Roses, Irises và Lilies; cột đầu ghi Revenue, Expenses và Net profit. Một giá trị nằm tại cột C, hàng 2 sẽ có địa chỉ C2.

Để đọc và tính đúng, làm lần lượt:
1. Xác định địa chỉ cần tìm. Nếu đề hỏi B4, tìm cột B rồi dò xuống hàng 4.
2. Đọc nhãn hàng và cột để hiểu ý nghĩa. B4 có thể là chi phí của một loại hoa, tùy vị trí tiêu đề.
3. Nếu cần tính lợi nhuận ròng, xác định ô doanh thu và ô chi phí tương ứng, rồi viết công thức bắt đầu bằng `=`. Ví dụ minh họa: nếu doanh thu ở B2 và chi phí ở B3, công thức là `=B2-B3`.
4. Kiểm tra rằng hai ô thuộc cùng loại hoa hoặc cùng nhóm quan sát. Nếu tham chiếu lệch cột, phép trừ vẫn chạy nhưng kết quả sẽ không trả lời đúng câu hỏi.

Trong bảng số đơn giản dưới đây, B4 là giá trị tại cột B và hàng 4. Không dùng số thứ tự hàng làm một phần của tên cột.

## 8. Thực hành
Một bảng có các cột A: Mã đơn, B: Sản phẩm, C: Số lượng, D: Đơn giá. Hàng 1 là tiêu đề; ở hàng 4, số lượng là 3 và đơn giá là 20. Hãy xác định địa chỉ ô đơn giá, nêu công thức tính thành tiền của hàng 4, và chọn thao tác phù hợp để hiển thị tên sản phẩm dài trên nhiều dòng.

- [ ] Ghi địa chỉ ô đơn giá.
- [ ] Viết công thức thành tiền bằng tham chiếu ô.
- [ ] Chọn text wrap, sort, filter hay dropdown cho tên dài.
- [ ] Giải thích vì sao công thức bắt đầu bằng dấu bằng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đơn giá ở D4. Số lượng ở C4, nên công thức thành tiền là `=C4*D4`. Dấu `=` báo cho bảng tính biết nội dung là công thức cần tính. Dùng text wrap để tên sản phẩm tự hiển thị trên nhiều dòng; thao tác này không thay đổi giá trị dữ liệu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hàng với cột** — hàng chạy ngang và dùng số; cột chạy dọc và dùng chữ cái.
- **Nhầm địa chỉ D3 với hàng 3, cột D theo thứ tự viết đảo** — địa chỉ luôn ghi chữ cột trước rồi số hàng.
- **Nhầm thuộc tính với giá trị** — thuộc tính mô tả khía cạnh dữ liệu, thường có tên ở tiêu đề; giá trị là nội dung cụ thể trong ô.
- **Nhầm sắp xếp với ngắt dòng** — sắp xếp đổi thứ tự dữ liệu; text wrap điều chỉnh cách văn bản hiển thị trong ô.

## 10. Giải thích bằng lời của bạn
1. Vì sao ô là đơn vị cơ bản của bảng tính?
2. Hãy giải thích cách đọc địa chỉ ô bất kỳ bằng một ví dụ.
3. Thuộc tính và tiêu đề cột giúp người phân tích hiểu bảng như thế nào?
4. Công thức có tham chiếu ô khác gì với việc gõ sẵn một kết quả?

## 11. Câu hỏi ôn tập
### Câu 1
Trong bảng sau, số nào nằm trong ô B4?

|  | A | B | C | D | E |
|---|---:|---:|---:|---:|---:|
| 1 | 909 | 365 | 794 | 649 | 846 |
| 2 | 347 | 221 | 351 | 737 | 362 |
| 3 | 520 | 705 | 990 | 256 | 393 |
| 4 | 797 | 986 | 184 | 292 | 482 |
| 5 | 993 | 161 | 212 | 764 | 970 |

A. 737  
B. 161  
C. 986  
D. 649  

**Đáp án:** C. **Giải thích:** B4 là giao điểm cột B và hàng 4, có giá trị 986. A và D thuộc các ô khác; B là giá trị ở hàng 5 cột B.

### Câu 2
Tính năng nào làm văn bản dài tự xuống dòng trong ô và có thể khiến chiều cao hàng tăng?

A. Text wrap  
B. Filter  
C. Sort  
D. Dropdown  

**Đáp án:** A. **Giải thích:** Text wrap điều chỉnh cách hiển thị văn bản. Filter ẩn hàng theo điều kiện, sort đổi thứ tự, còn dropdown cung cấp danh sách lựa chọn.

### Câu 3
Trong bảng sau, những yếu tố nào là thuộc tính? (chọn nhiều)

|  | A | B | C | D |
|---|---|---|---|---|
|  |  | Roses | Irises | Lilies |
| 1 | Revenue | $15,837 | $10,224 | $13,857 |
| 2 | Expenses | $6,409 | $3,592 | $4,002 |
| 3 | Net profit | $9,428 | $6,632 | $9,855 |

A. Lilies  
B. Revenue  
C. Net profit  
D. Irises  

**Đáp án:** A, B, C, D. **Giải thích:** Các tên loại hoa và chỉ tiêu đều mô tả khía cạnh của dữ liệu trong bảng. Những con số tiền là giá trị cụ thể thuộc các thuộc tính đó.

### Câu 4
Ký hiệu nào thường được dùng để bắt đầu công thức trong bảng tính?

A. Dấu gạch chéo `/`  
B. Dấu cộng `+`  
C. Dấu sao `*`  
D. Dấu bằng `=`  

**Đáp án:** D. **Giải thích:** Dấu bằng báo cho bảng tính biết biểu thức tiếp theo cần được tính. Các ký hiệu còn lại có thể là toán tử nhưng không phải ký hiệu bắt đầu công thức thông dụng.

### Câu 5
Đúng hay sai: hàng trong bảng tính được sắp xếp theo chiều ngang và đánh số bằng số.

A. Đúng  
B. Sai  

**Đáp án:** A. Đúng. **Giải thích:** Hàng chạy ngang và dùng số thứ tự. Cột chạy dọc và thường được đặt tên bằng chữ cái.

### Câu 6
Một công thức bảng tính dùng tham chiếu ô để làm gì?

A. Đổi tên cột tự động  
B. Chỉ ra các giá trị được dùng để tính toán  
C. Sắp xếp hàng theo bảng chữ cái  
D. Tăng chiều cao hàng  

**Đáp án:** B. **Giải thích:** Tham chiếu ô xác định vị trí dữ liệu mà công thức sử dụng. Các thao tác còn lại không phải vai trò của tham chiếu.

### Câu 7
Giải thích ngắn gọn vì sao công thức có tham chiếu ô hữu ích hơn việc nhập trực tiếp một kết quả cố định.

**Đáp án:** Công thức dùng dữ liệu tại các ô xác định và có thể tính lại khi dữ liệu thay đổi. Kết quả cố định không tự cập nhật theo dữ liệu đầu vào.

## 12. Tóm tắt kiến thức
- Ô lưu dữ liệu; hàng chạy ngang và đánh số, cột chạy dọc và đặt tên bằng chữ cái.
- Địa chỉ ô ghép chữ cột trước số hàng, chẳng hạn D3.
- Thuộc tính mô tả khía cạnh dữ liệu; tiêu đề giúp nhận diện thuộc tính và diễn giải giá trị.
- Có thể sắp xếp dữ liệu theo chữ hoặc số; text wrap giúp văn bản dài hiển thị vừa ô.
- Công thức bắt đầu bằng dấu bằng và dùng tham chiếu ô để tính toán, có thể tự cập nhật khi dữ liệu đổi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Bắt đầu với SQL](./02-bat-dau-voi-sql.md) để tìm hiểu cách truy vấn dữ liệu trong cơ sở dữ liệu.
