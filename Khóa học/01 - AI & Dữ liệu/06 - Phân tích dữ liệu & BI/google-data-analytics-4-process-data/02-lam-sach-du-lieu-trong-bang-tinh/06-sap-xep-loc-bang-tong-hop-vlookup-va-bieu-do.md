---
id: "gda-process--15"
title: "Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu"
description: "Bạn sẽ biết cách sắp xếp, lọc, tóm tắt, đối chiếu và trực quan hóa dữ liệu để phát hiện vấn đề trong bảng tính."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "lam-sach-du-lieu"]
objectives:
  - "Giải thích cách sắp xếp và lọc hỗ trợ tìm kiếm, nhận diện dữ liệu bất thường."
  - "Mô tả cách bảng tổng hợp nhóm và tóm tắt dữ liệu."
  - "Vận dụng VLOOKUP với chế độ khớp chính xác để tra cứu dữ liệu."
  - "Chọn biểu đồ phù hợp để quan sát giá trị lệch và ngoại lệ."
prerequisites:
  - "Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM"
assessment: true
---

# Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày năm thao tác bảng tính giúp tổ chức và kiểm tra dữ liệu: sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ. Chúng giúp bạn tìm vấn đề nhanh hơn, nhưng kết quả vẫn cần được kiểm tra trước khi kết luận dữ liệu đã sạch.

## 1. Tổng quan

Sau khi xử lý chuỗi văn bản, bạn có thể cần nhìn dữ liệu theo thứ tự khác, chỉ xem những dòng liên quan hoặc so sánh thông tin ở nhiều bảng. Bảng tính có những công cụ để thực hiện các việc đó mà không phải đọc từng ô một. Bảng tổng hợp giúp thu gọn tập dữ liệu thành các nhóm và phép tính. Biểu đồ giúp nhận ra hình dạng dữ liệu, điểm lệch và giá trị bất thường. Đây là các thao tác hỗ trợ làm sạch và kiểm tra dữ liệu trước khi phân tích sâu hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích cách sắp xếp và lọc hỗ trợ tìm kiếm, nhận diện dữ liệu bất thường.
- [ ] Mô tả cách bảng tổng hợp nhóm và tóm tắt dữ liệu.
- [ ] Vận dụng VLOOKUP với chế độ khớp chính xác để tra cứu dữ liệu.
- [ ] Chọn biểu đồ phù hợp để quan sát giá trị lệch và ngoại lệ.

## 3. Kiến thức cần chuẩn bị

Ở bài [Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM](./05-ham-van-ban-split-left-right-mid-concatenate-trim.md), bạn đã thực hành biến đổi và chuẩn hóa văn bản. Trước khi dùng các công cụ trong bài này, hãy nhớ rằng mỗi hàng thường đại diện cho một bản ghi và mỗi cột là một trường. Luôn giữ nguyên dữ liệu gốc hoặc làm trên bản sao để có thể đối chiếu khi thao tác làm thay đổi cách hiển thị hay giá trị.

## 4. Thử đoán trước

1. Nếu sắp xếp một cột nhưng không chọn các cột còn lại, điều gì có thể xảy ra với các hàng?
2. Vì sao lọc dữ liệu không đồng nghĩa với xóa các dòng bị ẩn?
3. Một biểu đồ giá có thể gợi ý điều gì về chất lượng dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Sắp xếp để nhìn dữ liệu có trật tự

**Sorting** (sắp xếp) là đặt các hàng theo một thứ tự có ý nghĩa, chẳng hạn theo chữ cái hoặc theo số tăng dần, giảm dần. Sắp xếp giúp dễ hiểu dữ liệu, nhanh tìm một phần dữ liệu cụ thể và đưa các giá trị trùng lặp lại gần nhau để nhận diện. Đây là cách rà soát hữu ích, nhưng hai giá trị đứng cạnh nhau chưa chắc là trùng lặp theo nghĩa nghiệp vụ; cần so sánh đúng các trường định danh.

### 5.2. Lọc để tập trung vào tiêu chí

**Filtering** (lọc) chỉ hiển thị những hàng đáp ứng tiêu chí và tạm ẩn các hàng còn lại. Chẳng hạn, bạn có thể lọc giá lớn hơn một ngưỡng, hoặc chỉ xem giá trị chẵn hay lẻ. Lọc làm giảm phần dữ liệu phải quan sát nên tăng hiệu quả làm sạch. Các hàng bị ẩn vẫn còn trong tập dữ liệu, vì vậy hãy chú ý phạm vi khi sao chép, tính toán hay xuất dữ liệu.

### 5.3. Bảng tổng hợp để nhóm và tóm tắt

**Pivot table** (bảng tổng hợp) là công cụ tóm tắt dữ liệu bằng cách nhóm theo trường và thực hiện phép đếm, tính tổng hoặc tính trung bình. Nó tạo cái nhìn nhanh, gọn về các phần cần quan tâm mà không cần đọc từng hàng. Ví dụ, nhóm doanh thu theo sản phẩm có thể giúp bạn tìm sản phẩm có lợi nhuận cao nhất, rồi tập trung kiểm tra các dòng liên quan.

| Công cụ | Thao tác chính | Dùng để |
|---|---|---|
| Sắp xếp | Đổi thứ tự các hàng | Tìm đầu/cuối, đưa giá trị giống nhau gần nhau |
| Lọc | Ẩn hàng không khớp tiêu chí | Tập trung vào một tập con |
| Bảng tổng hợp | Nhóm và tính toán | So sánh tổng, số lượng hoặc trung bình theo nhóm |

### 5.4. VLOOKUP để tra cứu thông tin

**VLOOKUP** (tra cứu theo cột dọc) tìm một giá trị trong cột đầu tiên của vùng tra cứu rồi trả về thông tin tương ứng từ một cột khác trong cùng hàng. Hàm hữu ích khi dữ liệu cần thiết nằm ở nhiều bảng tính hoặc cơ sở dữ liệu khác nhau. Cấu trúc cơ bản là:

`=VLOOKUP(giá_trị_cần_tìm, vùng_dữ_liệu_tìm_kiếm, số_thứ_tự_cột_cần_lấy, FALSE)`

Tham số `FALSE` yêu cầu khớp chính xác. Cột chứa giá trị cần tìm phải là cột đầu tiên trong vùng tra cứu. Số thứ tự cột được đếm từ trái sang phải bên trong vùng đó, bắt đầu bằng 1.

### 5.5. Biểu đồ để quan sát hình dạng dữ liệu

**Chart** (biểu đồ) biểu diễn dữ liệu dưới dạng đồ thị hoặc hình thức trực quan khác, giúp nhận ra đặc điểm mà bảng số khó bộc lộ. Biểu đồ giá sản phẩm, chẳng hạn, có thể làm lộ giá quá thấp hoặc quá cao so với phần còn lại. Một điểm lạ là tín hiệu cần kiểm tra, chứ tự nó chưa chứng minh dữ liệu sai: có thể đó là lỗi nhập, nhưng cũng có thể là giá trị thật.

```mermaid
flowchart LR
A["Sắp xếp hoặc lọc"] --> B["Tập trung vào dữ liệu cần xem"]
B --> C["Nhóm và tóm tắt bằng bảng tổng hợp"]
C --> D["Tra cứu thông tin bằng VLOOKUP"]
D --> E["Quan sát điểm lệch qua biểu đồ"]
E --> F["Đối chiếu và xác minh"]
```

## 6. Giải thích chi tiết

Các công cụ này trả lời những câu hỏi khác nhau. Sắp xếp thay đổi thứ tự quan sát; lọc chọn một tập con để hiển thị; bảng tổng hợp nén nhiều dòng thành nhóm và phép tính; VLOOKUP nối thêm thông tin theo khóa; biểu đồ cho thấy hình dạng phân bố hoặc các điểm khác thường. Có thể phối hợp chúng: lọc nhóm cần rà soát, dùng bảng tổng hợp so sánh, rồi kiểm tra một số dòng gốc.

Khi làm sạch, hãy quan sát cả dữ liệu chi tiết lẫn kết quả tổng hợp. Bảng tổng hợp có thể cho thấy một sản phẩm có tổng lợi nhuận cao, nhưng không chỉ ra ngay dòng nào nhập sai. Hãy quay lại các bản ghi cấu thành con số đó. Tương tự, biểu đồ có thể chỉ ra giá bất thường nhưng cần kiểm tra đơn vị tiền tệ, dấu thập phân và nguồn dữ liệu trước khi sửa.

> [!TIP] Mẹo
> Khi sắp xếp, chọn toàn bộ vùng dữ liệu để các giá trị ở các cột tiếp tục nằm đúng cùng một hàng. Nếu bảng có tiêu đề, xác nhận bảng tính nhận đúng hàng tiêu đề trước khi sắp xếp.

> [!WARNING] Cảnh báo
> VLOOKUP khớp chính xác vẫn có thể không tìm thấy mã nếu có khoảng trắng thừa, khác kiểu dữ liệu hoặc khác ký tự. Hãy kiểm tra định dạng và giá trị khóa ở cả hai bảng trước khi kết luận rằng bản ghi không tồn tại.

Giới hạn của VLOOKUP là hướng tra cứu gắn với cột đầu tiên của vùng. Nếu cột tra cứu nằm bên phải thông tin cần trả về, cần bố trí lại vùng hoặc dùng một phương pháp tra cứu khác phù hợp. Khi kết quả không khớp, không nên thay `FALSE` bằng khớp gần đúng để che lỗi: hãy rà lại mã, khoảng trắng, kiểu dữ liệu và phạm vi bảng.

## 7. Ví dụ minh họa

Giả sử bạn có bảng giao dịch với mã sản phẩm và muốn bổ sung tên sản phẩm từ một bảng danh mục. Bảng danh mục nhỏ như sau:

| Mã sản phẩm | Tên sản phẩm | Nhóm |
|---|---|---|
| P101 | Cốc sứ | Đồ uống |
| P205 | Bình nước | Phụ kiện |
| P310 | Túi vải | Phụ kiện |

Trong bảng giao dịch, ô A2 chứa mã `P205`. Bảng danh mục nằm trong vùng H2:J4, cột H là mã, I là tên và J là nhóm.

1. Chọn ô kết quả cần điền, ví dụ B2, nơi sẽ hiển thị tên sản phẩm.
2. Nhập `=VLOOKUP(A2, H2:J4, 2, FALSE)`. Vùng bắt đầu bằng cột mã; số `2` yêu cầu lấy giá trị ở cột thứ hai của vùng, tức tên sản phẩm.
3. Kết quả là `Bình nước`, vì mã `P205` khớp chính xác với hàng thứ hai trong danh mục.
4. Nếu muốn lấy nhóm, dùng `=VLOOKUP(A2, H2:J4, 3, FALSE)` và kết quả là `Phụ kiện`.
5. Kiểm tra các ô lỗi hoặc trống bằng cách đối chiếu một số mã với danh mục. Không tự điền mã không tìm thấy nếu chưa xác định nguyên nhân.

Sau khi bổ sung, bạn có thể lọc các mã chưa khớp để điều tra. Tiếp đó, tạo bảng tổng hợp đếm giao dịch theo nhóm và biểu đồ số lượng theo nhóm để phát hiện nhóm có kết quả bất thường. Các bước này giúp định vị vấn đề; quyết định sửa vẫn cần dựa trên dữ liệu gốc và quy tắc nghiệp vụ.

## 8. Thực hành

Giả sử bảng giao dịch có cột `Mã`, `Giá`, `Số lượng`; bảng danh mục đặt trong `H2:J5` với cột H là Mã, I là Tên, J là Nhóm. Hãy thực hiện các việc sau:

- [ ] Sắp xếp các giao dịch theo Giá từ thấp đến cao, bảo đảm cả hàng đi cùng nhau.
- [ ] Lọc các giao dịch có Giá lớn hơn 100.
- [ ] Viết công thức lấy Tên cho mã trong ô A2.
- [ ] Nêu cách dùng bảng tổng hợp để so sánh tổng Số lượng theo Nhóm.
- [ ] Chọn một biểu đồ để quan sát Giá và giải thích điều gì cần kiểm tra nếu có điểm cao khác thường.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Sắp xếp toàn bộ vùng giao dịch theo cột Giá tăng dần, không sắp riêng một cột.
- Đặt điều kiện lọc Giá lớn hơn 100; những hàng khác bị ẩn tạm thời.
- Công thức: `=VLOOKUP(A2, H2:J5, 2, FALSE)`. Cột Tên là cột thứ hai trong vùng.
- Đặt Nhóm vào trường hàng và Số lượng vào phần giá trị, chọn phép tính tổng.
- Có thể dùng biểu đồ phân tán hoặc biểu đồ cột để quan sát giá. Điểm cao khác thường là dấu hiệu cần kiểm tra đơn vị, lỗi nhập và đối chiếu bản ghi, chưa phải căn cứ tự động xóa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sắp xếp với lọc** — sắp xếp đổi thứ tự các hàng; lọc ẩn tạm thời những hàng không khớp tiêu chí.
- **Nhầm hàng bị ẩn với hàng đã xóa** — lọc không loại bỏ dữ liệu; hãy kiểm tra trạng thái lọc trước khi đếm hoặc sao chép.
- **Nhầm bảng tổng hợp với dữ liệu chi tiết** — bảng tổng hợp cung cấp số liệu theo nhóm; muốn tìm dòng gây ra số đó, hãy kiểm tra các dữ liệu ban đầu.
- **Nhầm giá trị ngoại lệ với lỗi chắc chắn** — biểu đồ chỉ ra điểm đáng xem xét; cần xác minh bằng ngữ cảnh và dữ liệu gốc.

## 10. Giải thích bằng lời của bạn

1. Sắp xếp dữ liệu có thể giúp nhận diện bản ghi trùng lặp như thế nào?
2. Khi nào bạn chọn lọc thay vì tạo bảng tổng hợp?
3. Giải thích vai trò của `FALSE` trong công thức VLOOKUP.
4. Vì sao cần kiểm tra một điểm bất thường trên biểu đồ trước khi sửa dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn đưa các mã giống nhau đứng gần nhau để rà soát. Thao tác nào phù hợp nhất?

A. Sắp xếp theo cột mã  
B. Lọc các dòng trống  
C. Tạo biểu đồ cột  
D. Tính trung bình bằng bảng tổng hợp  

**Đáp án:** A. **Giải thích:** Sắp xếp theo mã đưa các giá trị giống nhau lại gần nhau. Lọc chỉ ẩn hàng theo tiêu chí; biểu đồ và phép tính trung bình không làm mã đứng cạnh nhau.

### Câu 2

Bạn chỉ muốn xem các sản phẩm có giá lớn hơn một ngưỡng và giữ nguyên các dòng khác trong bảng. Nên dùng gì?

A. Xóa các dòng giá thấp  
B. Lọc theo điều kiện giá  
C. Sắp xếp theo tên  
D. Tạo VLOOKUP  

**Đáp án:** B. **Giải thích:** Lọc hiển thị các hàng thỏa điều kiện và ẩn phần còn lại. Xóa làm mất dòng; các lựa chọn khác không chọn tập con theo điều kiện giá.

### Câu 3

Trong `=VLOOKUP(A2, H2:J5, 2, FALSE)`, số `2` có nghĩa gì?

A. Tìm dòng thứ hai trong bảng  
B. Tìm hai kết quả phù hợp  
C. Lấy giá trị ở cột thứ hai của vùng H2:J5  
D. So sánh hai bảng  

**Đáp án:** C. **Giải thích:** Số thứ tự cột đếm trong vùng tra cứu, bắt đầu từ cột H là 1. Vì vậy 2 là cột I. Hàm không chỉ định số dòng hay số kết quả.

### Câu 4

Bạn muốn so sánh tổng lợi nhuận theo sản phẩm bằng cách nhóm nhiều giao dịch. Công cụ nào phù hợp nhất?

A. Tìm và thay thế  
B. Lọc một dòng  
C. Sắp xếp theo ngày  
D. Bảng tổng hợp  

**Đáp án:** D. **Giải thích:** Bảng tổng hợp nhóm dữ liệu theo sản phẩm và tính tổng lợi nhuận. Các thao tác còn lại không tạo phép tổng hợp theo nhóm.

### Câu 5

Chọn nhiều: Những việc nào là cách dùng phù hợp của các công cụ trong bài?

A. Dùng biểu đồ giá để phát hiện điểm cần kiểm tra  
B. Dùng lọc để xóa vĩnh viễn các dòng không hiện ra  
C. Dùng VLOOKUP với `FALSE` để yêu cầu khớp chính xác  
D. Dùng bảng tổng hợp để đếm hoặc tính tổng theo nhóm  

**Đáp án:** A, C, D. **Giải thích:** Biểu đồ giúp phát hiện điểm bất thường; `FALSE` yêu cầu khớp chính xác; bảng tổng hợp có thể đếm và tính tổng. Lọc chỉ ẩn dòng, không xóa dữ liệu.

### Câu 6

Lọc một bảng tính sẽ xóa các hàng không đáp ứng điều kiện lọc. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lọc chỉ ẩn tạm thời những hàng không phù hợp. Các hàng đó vẫn nằm trong dữ liệu.

### Câu 7

Vì sao không nên xóa ngay một giá trị giá rất cao chỉ vì nó nổi bật trên biểu đồ?

**Đáp án:** Biểu đồ chỉ cho thấy giá trị cần kiểm tra, chưa chứng minh đó là lỗi. Cần đối chiếu dữ liệu gốc, đơn vị và ngữ cảnh trước khi quyết định sửa hoặc giữ.

## 12. Tóm tắt kiến thức

- Sắp xếp đổi thứ tự hàng để quan sát và tìm các giá trị gần nhau.
- Lọc chỉ hiển thị hàng thỏa tiêu chí; dữ liệu bị ẩn vẫn còn.
- Bảng tổng hợp nhóm dữ liệu và tính đếm, tổng hoặc trung bình.
- VLOOKUP tìm theo cột đầu tiên của vùng; `FALSE` yêu cầu khớp chính xác.
- Biểu đồ giúp nhận ra điểm lệch và ngoại lệ cần xác minh.

## 13. Tài liệu tham khảo

- Google Data Analytics Certificate, Khóa 4: Process Data from Dirty to Clean (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Lập bản đồ dữ liệu: khớp trường giữa các hệ thống](./07-lap-ban-do-du-lieu.md) để học cách đối chiếu và ghép các trường dữ liệu từ những hệ thống khác nhau.
