---
id: "gda-analyze--20"
title: "Khắc phục sự cố và hạn chế của VLOOKUP"
description: "Sau bài học, bạn có thể chẩn đoán lỗi VLOOKUP, xử lý giới hạn của hàm và chọn cách tra cứu phù hợp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "vlookup", "bang-tinh"]
objectives:
  - "Giải thích quy trình đặt câu hỏi và xử lý sự cố có hệ thống."
  - "Phân biệt khớp chính xác và khớp gần đúng trong VLOOKUP."
  - "Chẩn đoán lỗi #N/A, phạm vi bị dịch và thay đổi cấu trúc bảng."
  - "So sánh giới hạn của VLOOKUP với nhu cầu tra cứu thực tế."
prerequisites:
  - "VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu"
assessment: true
---

# Khắc phục sự cố và hạn chế của VLOOKUP

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn xử lý lỗi VLOOKUP theo từng bước, hiểu sự khác nhau giữa khớp chính xác và khớp gần đúng, đồng thời nhận ra khi nào giới hạn của hàm có thể làm sai hoặc thiếu kết quả.

## 1. Tổng quan

Nhà phân tích dữ liệu thường xuyên gặp lỗi và phải tìm cách xử lý, kể cả khi đã có nhiều kinh nghiệm. Làm việc lâu năm không có nghĩa là biết hết; điều quan trọng là biết đặt câu hỏi, tìm tài nguyên và học từ mỗi vấn đề. Trong bài [VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu](./02-vlookup-cu-phap-va-chuan-bi-du-lieu.md), bạn đã học cú pháp và cách chuẩn bị dữ liệu; bài này tập trung vào các sự cố thường gặp khi áp dụng công thức. Bạn cũng sẽ nhận ra giới hạn khiến VLOOKUP không đáp ứng mọi nhu cầu tra cứu.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình đặt câu hỏi và xử lý sự cố có hệ thống.
- [ ] Phân biệt khớp chính xác và khớp gần đúng trong VLOOKUP.
- [ ] Chẩn đoán lỗi #N/A, phạm vi bị dịch và thay đổi cấu trúc bảng.
- [ ] So sánh giới hạn của VLOOKUP với nhu cầu tra cứu thực tế.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm bài [VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu](./02-vlookup-cu-phap-va-chuan-bi-du-lieu.md). Hai ý cần nhớ:

- **VLOOKUP** (hàm tra cứu theo chiều dọc) tìm giá trị trong cột đầu tiên của một phạm vi rồi trả về dữ liệu từ cột khác trên cùng hàng.
- Đối số `index` là vị trí cột trả về tính từ đầu phạm vi, bắt đầu bằng 1. Đối số `is_sorted` chọn kiểu khớp: `FALSE` cho chính xác, `TRUE` cho gần đúng.

## 4. Thử đoán trước

1. Bạn kéo công thức xuống nhiều dòng và kết quả bắt đầu sai. Điều gì trong công thức có thể đang dịch chuyển?
2. Vì sao VLOOKUP có thể không phù hợp nếu bạn cần tất cả bản ghi trùng mã?
3. Khi nào khớp gần đúng có thể hữu ích, và điều kiện sắp xếp nào cần có?

## 5. Kiến thức cốt lõi

### 5.1. Xử lý sự cố là một kỹ năng liên tục

**Troubleshooting** (khắc phục sự cố) là quá trình làm rõ vấn đề, tìm nguyên nhân và chọn giải pháp. Nhà phân tích không cần biết sẵn mọi câu trả lời. Họ cần chia nhỏ vấn đề, dùng nguồn hỗ trợ phù hợp và ghi nhận cách ngăn lỗi quay lại.

Một quy trình bốn bước giúp công việc bớt rối:

1. **Ưu tiên vấn đề:** xác định vấn đề nào ảnh hưởng nhiều nhất hoặc cần xử lý trước.
2. **Mô tả vấn đề ngắn gọn:** nói rõ điều gì xảy ra, ở đâu và kết quả mong đợi là gì.
3. **Tìm tài nguyên:** kiểm tra công thức, tài liệu trợ giúp, tìm kiếm trực tuyến hoặc hỏi đồng nghiệp.
4. **Ngăn tái diễn:** cập nhật quy trình, hướng dẫn hoặc cách bảo vệ bảng tính sau khi sửa.

```mermaid
flowchart TD
    A["Ưu tiên vấn đề"] --> B["Mô tả ngắn gọn"]
    B --> C["Tìm tài nguyên hỗ trợ"]
    C --> D["Sửa và kiểm tra"]
    D --> E["Cập nhật quy trình"]
```

### 5.2. VLOOKUP làm gì và dùng ở đâu?

VLOOKUP tìm một giá trị trong cột đầu của phạm vi. Khi tìm thấy, hàm lấy giá trị ở cột được chỉ định trong cùng hàng. Nếu có nhiều hàng khớp, hàm chỉ trả về kết quả khớp đầu tiên, không liệt kê mọi kết quả.

Các trường hợp sử dụng thường gặp:

- Người quản lý cửa hàng tra mã sản phẩm trong danh mục để điền tên hoặc thông tin sản phẩm vào bảng bán hàng.
- Giáo viên ghép thông tin từ bảng điểm và bảng điểm danh bằng một mã học sinh chung.

Đây là cách điền hoặc kết hợp thông tin giữa các bảng tính dựa trên khóa tra cứu.

### 5.3. Cú pháp và kiểu khớp

Cú pháp tổng quát:

`VLOOKUP(search_key, range, index, is_sorted)`

| Đối số | Ý nghĩa |
|---|---|
| `search_key` | Giá trị cần tìm; có thể là số, văn bản hoặc tham chiếu ô. |
| `range` | Phạm vi tra cứu; cột đầu tiên của phạm vi là cột được tìm. |
| `index` | Vị trí cột lấy kết quả, tính từ cột đầu tiên của phạm vi là 1. |
| `is_sorted` | `FALSE` để khớp chính xác; `TRUE` để khớp gần đúng. |

| Giá trị | Hành vi | Yêu cầu và kết quả |
|---|---|---|
| `FALSE` | Khớp chính xác | Chỉ trả về khi tìm được giá trị khớp; thường dùng cho mã định danh. |
| `TRUE` | Khớp gần đúng | Cột đầu phải sắp xếp tăng dần; trả về giá trị lớn nhất không vượt quá giá trị tìm. |

VLOOKUP tìm theo chiều dọc trong cột đầu của phạm vi. Với khớp gần đúng, việc cột đầu được sắp tăng dần là thiết yếu; nếu dữ liệu không theo thứ tự đó, kết quả có thể không đáng tin cậy.

### 5.4. Những giới hạn cần nhận ra

| Giới hạn | Tác động |
|---|---|
| Chỉ trả về khớp đầu tiên | Các hàng trùng khóa khác không được trả về. |
| Chỉ tra cứu trong cột đầu và trả về cột bên phải | Muốn lấy dữ liệu nằm bên trái, cần chuyển hoặc sao chép cột để đặt cột tìm kiếm ở đầu phạm vi. |

### 5.5. Các lỗi phổ biến

- **#N/A:** không tìm thấy giá trị khớp với `search_key`. Có thể do giá trị không tồn tại hoặc cách biểu diễn hai giá trị không khớp.
- **Kéo công thức làm lệch phạm vi:** nếu phạm vi bảng không được cố định, nó dịch chuyển theo từng hàng.
- **Bảng tính thay đổi:** thêm, xóa hoặc di chuyển cột có thể khiến vị trí cột trả về không còn chỉ đúng trường mong muốn.

## 6. Giải thích chi tiết

### Khóa phạm vi khi kéo công thức

Tham chiếu tương đối thay đổi khi sao chép công thức. Nếu bảng danh mục nằm trong `A2:C100`, khi kéo công thức xuống, phạm vi có thể lần lượt biến thành `A3:C101`, `A4:C102`… Khi phạm vi trượt, một số mã ở đầu bảng không còn nằm trong vùng tìm kiếm.

Dùng dấu đô la để cố định cả cột và hàng của phạm vi: `$A$2:$C$100`. Ví dụ:

`=VLOOKUP(E2,$A$2:$C$100,3,FALSE)`

Ô tìm `E2` vẫn thay đổi thành `E3`, `E4` khi kéo xuống, còn phạm vi bảng giữ nguyên.

> [!TIP] Kiểm tra công thức
> Sau khi kéo công thức, chọn một ô ở giữa danh sách và kiểm tra cả `search_key` lẫn `range`. Khóa phạm vi bằng dấu `$` giúp tránh việc vùng tra cứu trôi đi.

### Bảng thay đổi cấu trúc

Chỉ số `index` đếm vị trí cột trong phạm vi. Nếu cột bị chèn hoặc chuyển chỗ, công thức có thể trả về trường khác mà không nhất thiết báo lỗi. Có thể bảo vệ vùng dữ liệu để hạn chế chỉnh sửa ngoài ý muốn. Một cách khác là dùng `MATCH` để xác định vị trí cột theo tên tiêu đề thay vì ghi cứng con số vị trí; việc này giúp công thức thích ứng tốt hơn với thay đổi vị trí cột, nhưng vẫn cần kiểm tra dữ liệu và tiêu đề.

> [!WARNING] Khớp gần đúng
> Chỉ dùng `TRUE` khi cột đầu đã được sắp xếp tăng dần và bạn thật sự muốn lấy mốc gần nhất không vượt quá giá trị tìm. Với mã sản phẩm, mã học sinh hoặc khóa cần trùng tuyệt đối, hãy dùng `FALSE`.

### Xử lý #N/A theo quy trình

`#N/A` thường cho biết hàm không tìm thấy giá trị khớp. Trước tiên hãy xác định công thức đang tìm khóa nào và vùng nào chứa khóa đó. Tiếp theo, kiểm tra khóa có thực sự tồn tại trong cột đầu của phạm vi không, rồi xem hai giá trị có cùng kiểu và cách viết hay không. Nếu vẫn chưa rõ, tra tài liệu trợ giúp hoặc hỏi đồng nghiệp với mô tả ngắn, có ví dụ công thức và kết quả mong đợi. Sau khi sửa, ghi lại nguyên nhân và cách kiểm tra để giảm khả năng lặp lại.

## 7. Ví dụ minh họa

Giả sử bảng danh mục ở `A2:C4` có các cột Mã, Tên và Nhóm:

| Mã | Tên | Nhóm |
|---|---|---|
| P01 | Bình nước | Gia dụng |
| P02 | Sổ tay | Văn phòng |
| P03 | Túi vải | Phụ kiện |

Ở `E2` là mã cần tra, chẳng hạn `P02`. Công thức lấy tên sản phẩm là:

`=VLOOKUP(E2,$A$2:$C$4,2,FALSE)`

Các bước suy luận:

1. `E2` là `search_key`, tức khóa cần tìm.
2. `$A$2:$C$4` là phạm vi; cột đầu tiên chứa mã nên phù hợp làm cột tìm kiếm.
3. `2` chọn cột Tên, tính từ cột đầu của phạm vi.
4. `FALSE` yêu cầu khớp chính xác với `P02`.
5. Kết quả là “Sổ tay”. Dấu `$` giữ nguyên phạm vi khi kéo công thức xuống dòng tiếp theo.

Nếu `P02` không có trong cột A, công thức báo `#N/A`. Nếu danh mục có hai hàng cùng mã `P02`, VLOOKUP chỉ trả về hàng khớp đầu tiên. Nếu muốn lấy Nhóm, đổi `index` thành `3`.

## 8. Thực hành

Bảng danh mục có mã sản phẩm ở cột A, tên ở cột B và giá ở cột C, từ hàng 2 đến hàng 30. Mã cần tra nằm ở `E2`. Hãy viết công thức lấy giá chính xác, sau đó nêu hai điều cần kiểm tra nếu công thức trả về `#N/A`.

- [ ] Chọn đúng cột đầu làm nơi tìm mã.
- [ ] Chọn đúng vị trí cột giá trong phạm vi.
- [ ] Dùng kiểu khớp chính xác.
- [ ] Cố định phạm vi để có thể kéo công thức.
- [ ] Đề xuất hai kiểm tra cho lỗi `#N/A`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Công thức:

`=VLOOKUP(E2,$A$2:$C$30,3,FALSE)`

Số `3` chọn cột giá, còn `FALSE` yêu cầu trùng chính xác. Khi thấy `#N/A`, hãy kiểm tra mã có tồn tại trong cột A hay không và xác nhận giá trị tra cứu với mã trong bảng không khác kiểu dữ liệu hoặc cách viết.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khớp gần đúng với khớp chính xác** — `TRUE` tìm mốc gần nhất không vượt quá giá trị tìm và đòi hỏi cột đầu tăng dần; `FALSE` đòi hỏi giá trị trùng khớp.
- **Nhầm chỉ số cột với số thứ tự cột trên trang tính** — `index` đếm từ cột đầu của `range`, không nhất thiết từ cột A.
- **Nhầm khóa phạm vi với khóa ô tra cứu** — thường khóa vùng bảng bằng `$`, nhưng để ô khóa như `E2` dịch theo từng hàng khi kéo.
- **Nhầm một kết quả với mọi kết quả** — VLOOKUP chỉ trả về khớp đầu tiên nếu có nhiều hàng cùng khóa.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân bằng lời của mình:

1. Mô tả bốn bước xử lý sự cố và lý do nên xử lý từng vấn đề một.
2. Giải thích khi nào dùng `FALSE`, khi nào có thể dùng `TRUE`.
3. Nêu hai giới hạn của VLOOKUP về số kết quả và hướng tra cứu.
4. Giải thích cách dấu `$` giúp công thức ổn định khi kéo xuống.

## 11. Câu hỏi ôn tập

### Câu 1

VLOOKUP tìm giá trị trong phần nào của phạm vi?

A. Cột đầu tiên  
B. Cột cuối cùng  
C. Mọi cột cùng lúc  
D. Hàng đầu tiên  

**Đáp án:** A. **Giải thích:** VLOOKUP tìm theo chiều dọc trong cột đầu của `range`; sau đó lấy dữ liệu ở cột được chỉ định.

### Câu 2

Công thức cần tra cứu mã chính xác trong bảng. Giá trị `is_sorted` nào phù hợp nhất?

A. `TRUE`, vì luôn nhanh và chính xác  
B. `FALSE`, vì yêu cầu khớp chính xác  
C. Bỏ đối số này trong mọi trường hợp  
D. `TRUE`, miễn cột trả về đã sắp xếp  

**Đáp án:** B. **Giải thích:** `FALSE` chọn khớp chính xác. `TRUE` là khớp gần đúng và phụ thuộc vào thứ tự tăng dần của cột đầu.

### Câu 3

Khi dùng `TRUE`, hành vi đúng là gì?

A. Trả về tất cả hàng trùng  
B. Chỉ tìm từ dưới lên  
C. Trả về giá trị lớn nhất không vượt quá giá trị tìm, với cột đầu sắp tăng dần  
D. Trả về giá trị nhỏ nhất bất kể giá trị tìm  

**Đáp án:** C. **Giải thích:** Khớp gần đúng yêu cầu cột đầu được sắp tăng dần và trả về mốc lớn nhất không vượt quá khóa tra cứu.

### Câu 4

Chọn nhiều giới hạn đúng của VLOOKUP. (chọn nhiều)

A. Chỉ trả về khớp đầu tiên khi có nhiều kết quả  
B. Có thể trả về cột nằm bên trái cột tìm mà không đổi phạm vi  
C. Chỉ tra cứu ở cột đầu của phạm vi và trả dữ liệu từ cột bên phải  
D. Luôn trả về mọi hàng trùng khóa  

**Đáp án:** A, C. **Giải thích:** VLOOKUP trả về khớp đầu tiên và lấy dữ liệu từ cột ở bên phải cột đầu. Nó không tự trả mọi kết quả và không tra cứu ngược sang trái.

### Câu 5

Bạn kéo công thức xuống và phạm vi tra cứu thay đổi theo từng hàng. Cách sửa phù hợp là gì?

A. Đổi `FALSE` thành `TRUE`  
B. Xóa `search_key`  
C. Thêm dấu `$` để cố định phạm vi  
D. Sắp xếp cột trả về giảm dần  

**Đáp án:** C. **Giải thích:** Dấu `$` cố định tham chiếu phạm vi, chẳng hạn `$A$2:$C$100`, trong khi ô khóa tra cứu vẫn có thể dịch theo từng hàng.

### Câu 6

Đúng hay sai: nếu có nhiều hàng khớp cùng một khóa, VLOOKUP mặc định trả về tất cả các hàng đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** VLOOKUP chỉ trả về giá trị của kết quả khớp đầu tiên.

### Câu 7

Đúng hay sai: `#N/A` có thể xuất hiện khi không tìm thấy giá trị khớp với `search_key`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `#N/A` cho biết VLOOKUP không tìm thấy giá trị khớp với khóa tra cứu.

### Câu 8

Nêu một quy trình ngắn để xử lý lỗi VLOOKUP và giảm khả năng lỗi lặp lại.

**Đáp án:** Trước hết, ưu tiên và mô tả ngắn gọn vấn đề. Tiếp theo, kiểm tra công thức và tìm hỗ trợ từ tài liệu hoặc đồng nghiệp; sau khi sửa, cập nhật hướng dẫn hay quy trình để lỗi ít tái diễn.

## 12. Tóm tắt kiến thức

- Khắc phục sự cố hiệu quả bắt đầu bằng việc ưu tiên và mô tả rõ vấn đề, rồi tìm tài nguyên và ngăn lỗi lặp lại.
- VLOOKUP tìm trong cột đầu của phạm vi và trả về dữ liệu từ cột khác cùng hàng.
- `FALSE` dùng cho khớp chính xác; `TRUE` dùng cho khớp gần đúng với cột đầu sắp tăng dần.
- VLOOKUP chỉ trả về khớp đầu tiên và chỉ lấy dữ liệu từ các cột bên phải cột tìm kiếm.
- Khóa phạm vi bằng `$`; kiểm tra `#N/A` bằng cách xác nhận khóa và phạm vi tra cứu.

## 13. Tài liệu tham khảo

1. Ghi chú học tập của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
2. [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Học tiếp [JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN](./04-join-trong-sql-khoa-chinh-khoa-ngoai-va-cac-loai-join.md) để chuyển từ tra cứu trong bảng tính sang kết hợp bảng bằng SQL.
