---
id: "gda-rprog--12"
title: "Khung dữ liệu, thao tác với tệp và ma trận"
description: "Giải thích cách tổ chức dữ liệu bằng khung dữ liệu và ma trận, trích xuất giá trị, và tạo, sao chép, xóa tệp bằng R."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "khung-du-lieu", "ma-tran", "tep-r"]
objectives:
  - "Giải thích cấu trúc hàng, cột của khung dữ liệu và phân biệt nó với vectơ, danh sách, ma trận."
  - "Tạo khung dữ liệu và ma trận bằng cú pháp R, rồi trích xuất phần tử theo vị trí."
  - "Liệt kê và vận dụng các hàm file.create(), file.copy() và unlink() trên tệp mẫu."
prerequisites:
  - "Ngày và giờ trong R với gói lubridate"
assessment: true
---

# Khung dữ liệu, thao tác với tệp và ma trận
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn hiểu cách R sắp xếp dữ liệu thành hàng, cột hoặc ma trận, đồng thời thực hiện các thao tác tệp cơ bản. Chọn đúng cấu trúc và biết chính xác lệnh tệp làm gì giúp mã rõ ràng, dữ liệu dễ xử lý và tránh xóa nhầm.

## 1. Tổng quan
Dữ liệu phân tích thường gồm nhiều đối tượng và thuộc tính, vì vậy cần một cấu trúc để sắp xếp các giá trị có quan hệ với nhau. Trong R, khung dữ liệu là cách phổ biến để lưu và phân tích dữ liệu dạng bảng. Ma trận cũng có hàng và cột, nhưng mọi phần tử trong đó phải cùng kiểu dữ liệu. Bên cạnh việc tổ chức dữ liệu trong bộ nhớ, R còn có thể tạo, sao chép và xóa tệp trên máy tính. Bài này nằm sau phần ngày giờ và trước phần toán tử; trọng tâm là hiểu cấu trúc dữ liệu và thao tác cơ bản, chưa đi sâu vào quy trình nhập, làm sạch tệp ở các bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích cấu trúc hàng, cột của khung dữ liệu và phân biệt nó với vectơ, danh sách, ma trận.
- [ ] Tạo khung dữ liệu và ma trận bằng cú pháp R, rồi trích xuất phần tử theo vị trí.
- [ ] Liệt kê và vận dụng các hàm `file.create()`, `file.copy()` và `unlink()` trên tệp mẫu.

## 3. Kiến thức cần chuẩn bị
Bài trước, [Ngày và giờ trong R với gói lubridate](./04-ngay-gio-trong-r-voi-lubridate.md), giới thiệu cách biểu diễn ngày giờ. Bạn chỉ cần nhớ rằng dữ liệu trong R được lưu trong các đối tượng, và hàm là cách yêu cầu R thực hiện một việc. Dấu ngoặc vuông `[]` dùng để lấy phần tử theo vị trí; trong cấu trúc hai chiều, vị trí được ghi theo thứ tự hàng rồi đến cột.

## 4. Thử đoán trước
1. Nếu một bảng có cột tuổi và cột tên, vì sao khung dữ liệu phù hợp hơn ma trận?
2. Lệnh `z[2, 1]` lấy giá trị ở vị trí nào?
3. Trước khi dùng lệnh xóa tệp, bạn nên kiểm tra điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Cấu trúc dữ liệu giúp tổ chức thông tin
**Data structure** (cấu trúc dữ liệu) có thể hình dung như một ngôi nhà chứa dữ liệu: nó quy định dữ liệu được sắp xếp ra sao để ta tìm, xử lý và rút ra kết luận. Mỗi kiểu cấu trúc phù hợp với một cách tổ chức nhất định. Chọn cấu trúc không chỉ là vấn đề cú pháp; nó ảnh hưởng đến cách bạn truy cập và phân tích các giá trị.

### 5.2. Khung dữ liệu là bảng có hàng và cột
**Data frame** (khung dữ liệu) là cách phổ biến nhất để lưu trữ và phân tích dữ liệu trong R. Nó tương tự một bảng tính hoặc một bảng trong SQL. Mỗi **variable** (biến) thường nằm trong một cột, còn mỗi **observation** (quan sát) thường nằm trong một hàng. Chẳng hạn, bảng học viên có thể có cột mã học viên và điểm; mỗi hàng là thông tin của một học viên.

Tạo khung dữ liệu trong R bằng `data.frame()`. Hàm `c()` ghép các giá trị thành vectơ để dùng làm các cột:

```r
z <- data.frame(x = c(1, 2, 3), y = c(1.5, 5.5, 7.5))
z
```

Khung dữ liệu gồm cột `x` với các giá trị 1, 2, 3 và cột `y` với các giá trị 1.5, 5.5, 7.5. Mặc định R đánh số hàng; mỗi hàng ghép các giá trị cùng vị trí từ hai cột. Tên `x`, `y` được đặt ngay trong lời gọi hàm.

### 5.3. Bốn cấu trúc thường gặp
**Matrix** (ma trận) là tập hợp hai chiều gồm các phần tử cùng một kiểu dữ liệu, chẳng hạn toàn số hoặc toàn giá trị logic. So với khung dữ liệu, điểm khác cốt lõi là ma trận không được thiết kế để chứa các cột có kiểu khác nhau. **List** (danh sách) có thể chứa các phần tử khác kiểu hoặc kích thước; **vector** (vectơ) là một dãy một chiều, thường gồm các giá trị cùng kiểu.

| Cấu trúc | Số chiều | Kiểu phần tử | Trường hợp phù hợp |
|---|---:|---|---|
| Vectơ | Một chiều | Thường một kiểu | Một dãy điểm số hoặc tên |
| Danh sách | Có thể chứa các phần tử phức hợp | Có thể nhiều kiểu | Gom các đối tượng khác loại |
| Khung dữ liệu | Hai chiều, hàng và cột | Các cột có thể khác kiểu; mỗi cột thường đồng nhất | Dữ liệu dạng bảng với biến và quan sát |
| Ma trận | Hai chiều, hàng và cột | Một kiểu chung | Bảng số hoặc các giá trị cùng loại |

### 5.4. Tạo và đọc ma trận theo vị trí
Hàm `matrix()` tạo ma trận. Với `matrix(c(3:8), nrow = 2)`, `3:8` tạo dãy từ 3 đến 8, còn `nrow = 2` yêu cầu hai hàng:

```r
m <- matrix(c(3:8), nrow = 2)
m
```

Mặc định R điền ma trận theo cột. Vì vậy cột thứ nhất là 3, 4; cột thứ hai là 5, 6; cột thứ ba là 7, 8. Kết quả có hai hàng và ba cột:

```text
     [,1] [,2] [,3]
[1,]    3    5    7
[2,]    4    6    8
```

### 5.5. Chọn phần tử và thao tác với tệp
Với một đối tượng hai chiều, cú pháp `đối_tượng[hàng, cột]` lấy giá trị ở giao điểm của hàng và cột. Ví dụ, `z[2, 1]` là hàng thứ hai, cột thứ nhất của `z`, tức giá trị `2`. Tương tự, `m[1, 2]` là hàng thứ nhất, cột thứ hai của `m`, tức `5`.

R có các hàm cơ bản để thao tác tệp: `file.create()` tạo tệp, `file.copy()` sao chép tệp, `unlink()` xóa tệp. Đường dẫn tương đối như `"new_text_file.txt"` được hiểu từ thư mục làm việc hiện tại. Khi sao chép vào `"destination_folder"`, thư mục đích phải tồn tại sẵn.

```r
file.create("new_text_file.txt")
file.create("new_csv_file.csv")
file.copy("new_text_file.txt", "destination_folder")
unlink("new_csv_file.csv")
```

## 6. Giải thích chi tiết

### Cách đọc chỉ số hai chiều
Trong R, dấu phẩy trong `z[2, 1]` tách hai chiều: phần trước dấu phẩy là hàng, phần sau là cột. Cách nhớ hữu ích là “hàng trước, cột sau”. Nếu đảo thành `z[1, 2]`, bạn sẽ lấy giá trị hàng đầu tiên ở cột thứ hai, không phải cùng một ô. Với ma trận, thứ tự chỉ số cũng như vậy. R đánh số vị trí bắt đầu từ 1.

Sự giống nhau về hình dáng có thể gây nhầm: cả khung dữ liệu và ma trận đều hiển thị dạng lưới, nhưng quy tắc kiểu dữ liệu khác nhau. Một bảng phân tích có thể gồm tên loài dạng chữ, số đo dạng số và nhóm dạng phân loại; khung dữ liệu biểu diễn tự nhiên các cột như vậy. Ma trận phù hợp hơn khi mọi ô cùng kiểu, chẳng hạn một mảng số cần tính toán.

### Chọn cấu trúc theo dữ liệu
Hãy xem bạn cần giữ loại quan hệ nào. Một danh sách là hộp chứa nhiều thành phần, kể cả thành phần có kiểu khác nhau. Vectơ là một dãy đơn giản. Ma trận lưu dữ liệu đồng nhất thành lưới. Khung dữ liệu giữ dạng bảng, trong đó từng cột biểu diễn một biến và các hàng tương ứng với các quan sát. Đây là những quy tắc tổng quát; khi làm việc thực tế, vẫn cần kiểm tra kiểu từng cột và số hàng để bảo đảm dữ liệu được tạo đúng như dự kiến.

> [!TIP] Mẹo nhớ chỉ số
> Đọc `đối_tượng[hàng, cột]` thành “hàng trước, cột sau”. Hãy đếm từ 1 và thử với một bảng nhỏ mà bạn nhìn thấy được.

### Thao tác tệp phụ thuộc thư mục làm việc
Lệnh tạo tệp không hỏi bạn lưu ở đâu nếu chỉ đưa tên tệp. R dùng thư mục làm việc hiện tại. Vì thế, hai lần chạy cùng một lệnh từ hai thư mục khác nhau có thể tạo tệp ở hai nơi khác nhau. Khi sao chép, đối số thứ nhất là nguồn, đối số thứ hai là đích. Hãy xác nhận tệp nguồn có tồn tại và thư mục đích đã có trước khi chạy lệnh.

`file.create()` và `file.copy()` thường trả về giá trị logic cho biết thao tác có thành công hay không; kết quả còn tùy trạng thái hệ thống tệp và quyền truy cập. Nếu tệp đích đã tồn tại, cách xử lý có thể phụ thuộc hệ điều hành và tình huống, nên kiểm tra tệp thay vì giả định thao tác đã thành công. `unlink()` có thể xóa tệp hoặc đường dẫn được chỉ định. Đừng chạy nó với đường dẫn rộng hoặc chưa kiểm tra.

> [!WARNING] Cẩn thận khi xóa
> `unlink()` xóa tệp và thao tác đó có thể không hoàn tác được. Khi học, chỉ thử trên tệp mẫu do bạn tạo, kiểm tra đúng tên và thư mục trước khi chạy.

> [!NOTE] Ma trận điền theo cột
> Nếu muốn R điền theo hàng, có thể dùng đối số `byrow = TRUE`. Ví dụ ở đây không đặt đối số đó, nên R giữ mặc định điền theo cột.

## 7. Ví dụ minh họa
Giả sử bạn muốn lưu ba kết quả đo cho hai biến `x` và `y`, lấy một ô cụ thể, rồi tạo ma trận số để xem thứ tự điền. Dùng dữ liệu nhỏ sau để dễ đối chiếu:

```r
z <- data.frame(x = c(1, 2, 3), y = c(1.5, 5.5, 7.5))
z[2, 1]

m <- matrix(c(3:8), nrow = 2)
m[1, 2]
```

Bước 1: `data.frame()` ghép hai vectơ có cùng số phần tử. Cột `x` có ba giá trị và cột `y` cũng có ba giá trị, nên có thể ghép thành ba hàng. Mỗi hàng mang một cặp giá trị cùng vị trí.

Bước 2: `z[2, 1]` yêu cầu hàng 2, cột 1. Cột thứ nhất là `x`, và giá trị thứ hai trong cột đó là `2`. Ta đọc được ô cần tìm mà không phải in toàn bảng.

Bước 3: `matrix(c(3:8), nrow = 2)` có sáu số và hai hàng, nên tạo ba cột. R điền theo cột: cột đầu gồm 3, 4; cột hai gồm 5, 6; cột ba gồm 7, 8. Do đó `m[1, 2]` cho giá trị `5`.

Bước 4: nếu muốn thử thao tác tệp, tạo một tệp mẫu rồi sao chép nó vào thư mục đích có sẵn. Chỉ dùng `unlink()` sau khi xác nhận đúng tên tệp cần bỏ.

## 8. Thực hành
Tự làm trên RStudio. Tạo một khung dữ liệu có cột `ma` chứa 11, 12, 13 và cột `diem` chứa 7.5, 8, 9. Tạo ma trận từ các số 1 đến 6 với hai hàng. Thực hành tạo tệp văn bản mẫu, sao chép nó vào thư mục có sẵn, rồi xóa tệp mẫu. Nếu chưa có thư mục đích, hãy tạo thư mục đó trong giao diện quản lý tệp trước.

- [ ] Tạo khung dữ liệu tên `ket_qua` bằng `data.frame()`.
- [ ] Dùng chỉ số lấy điểm của hàng thứ hai.
- [ ] Tạo ma trận tên `n` với hai hàng và dự đoán giá trị `n[2, 2]` trước khi chạy.
- [ ] Tạo `sample.txt`, sao chép vào thư mục đích có sẵn, rồi xác nhận tệp trước khi xóa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
ket_qua <- data.frame(ma = c(11, 12, 13), diem = c(7.5, 8, 9))
ket_qua[2, 2]

n <- matrix(c(1:6), nrow = 2)
n[2, 2]

file.create("sample.txt")
file.copy("sample.txt", "destination_folder")
unlink("sample.txt")
```

`ket_qua[2, 2]` là `8`. Ma trận được điền theo cột: cột đầu là 1, 2; cột thứ hai là 3, 4; cột thứ ba là 5, 6, nên `n[2, 2]` là `4`. Hãy thay `destination_folder` bằng tên thư mục đã tồn tại trên máy bạn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hàng với cột** — `z[2, 1]` là hàng 2, cột 1; R nhận chỉ số theo thứ tự hàng rồi cột.
- **Nhầm khung dữ liệu với ma trận** — cả hai có dạng hai chiều, nhưng khung dữ liệu có thể chứa các cột khác kiểu; ma trận chỉ chứa một kiểu chung.
- **Nhầm thứ tự điền ma trận** — mặc định R điền theo cột, vì thế `matrix(c(3:8), nrow = 2)` có hàng đầu là 3, 5, 7.
- **Nhầm xóa tệp là thao tác an toàn để thử** — `unlink()` có thể xóa không hoàn tác; hãy kiểm tra đường dẫn và chỉ dùng tệp mẫu.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng lời của bạn cấu trúc dữ liệu giúp ích gì khi phân tích.
2. Hãy mô tả một hàng và một cột trong khung dữ liệu tương ứng với điều gì.
3. Hãy nêu điểm khác nhau quan trọng nhất giữa ma trận và khung dữ liệu.
4. Hãy viết lại ý nghĩa của `z[2, 1]` và một điều cần kiểm tra trước khi dùng `unlink()`.

## 11. Câu hỏi ôn tập

### Câu 1
Trong khung dữ liệu, cách tổ chức thông thường là gì?

A. Mỗi hàng là biến, mỗi cột là quan sát  
B. Mỗi cột là biến, mỗi hàng là quan sát  
C. Mỗi ô là một khung dữ liệu riêng  
D. Mọi cột phải có cùng kiểu dữ liệu  

**Đáp án:** B. **Giải thích:** Khung dữ liệu thường đặt biến theo cột, quan sát theo hàng. A đảo ngược quy ước; C mô tả sai cấu trúc; D là ràng buộc gần với ma trận hơn, không phải khung dữ liệu.

### Câu 2
Lệnh `z[2, 1]` lấy phần tử nào?

A. Hàng thứ nhất, cột thứ hai  
B. Hàng thứ hai, cột thứ hai  
C. Hàng thứ hai, cột thứ nhất  
D. Cột thứ nhất của mọi hàng  

**Đáp án:** C. **Giải thích:** Chỉ số trước dấu phẩy là hàng, sau dấu phẩy là cột. A đảo thứ tự; B đổi chỉ số cột; D không chỉ đến một ô đơn lẻ.

### Câu 3
Điều gì đúng về `matrix(c(3:8), nrow = 2)` trong R?

A. Tạo một ma trận 2 hàng, 3 cột và điền theo cột  
B. Tạo một ma trận 3 hàng, 2 cột và điền theo cột  
C. Tạo một khung dữ liệu có sáu cột  
D. Tạo một ma trận chỉ có một hàng  

**Đáp án:** A. **Giải thích:** Có sáu giá trị và yêu cầu hai hàng, nên có ba cột; mặc định R điền theo cột. B đảo số hàng và cột; C sai loại cấu trúc; D sai số hàng.

### Câu 4
Chọn nhiều: Đâu là những mô tả đúng về cấu trúc dữ liệu?

A. Vectơ thường là một dãy một chiều  
B. Ma trận có thể chứa tùy ý chữ và số mà vẫn giữ nguyên từng kiểu ở mỗi ô  
C. Danh sách có thể chứa các phần tử khác kiểu  
D. Khung dữ liệu thường có các cột là biến và hàng là quan sát  

**Đáp án:** A, C, D. **Giải thích:** Vectơ là dãy một chiều; danh sách có thể chứa thành phần khác kiểu; khung dữ liệu là dạng bảng. Ma trận chuyển các phần tử về một kiểu chung, nên B sai.

### Câu 5
Đúng/Sai: `file.copy("new_text_file.txt", "destination_folder")` dùng đối số đầu làm đích và đối số sau làm nguồn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đối số thứ nhất là tệp nguồn, đối số thứ hai là đích. Vì vậy phát biểu đảo ngược thứ tự là sai.

### Câu 6
Hàm nào trong R được dùng để xóa tệp hoặc đường dẫn đã chỉ định?

A. `file.create()`  
B. `file.copy()`  
C. `matrix()`  
D. `unlink()`  

**Đáp án:** D. **Giải thích:** `unlink()` thực hiện xóa. `file.create()` tạo tệp; `file.copy()` sao chép tệp; `matrix()` tạo ma trận.

### Câu 7
Vì sao cần thận trọng trước khi gọi `unlink("new_csv_file.csv")`?

**Đáp án:** Lệnh có thể xóa tệp và thao tác này có thể không hoàn tác được. Cần xác nhận đúng tên và vị trí, đồng thời chỉ thử trên tệp mẫu khi đang học.

## 12. Tóm tắt kiến thức
- Cấu trúc dữ liệu tổ chức giá trị để ta truy cập và phân tích có hệ thống.
- Khung dữ liệu là bảng phổ biến trong R: cột thường là biến, hàng là quan sát; các cột có thể khác kiểu.
- Ma trận có hai chiều nhưng chỉ chứa một kiểu dữ liệu chung; mặc định được điền theo cột.
- Cú pháp `x[hàng, cột]` lấy ô theo vị trí, với chỉ số bắt đầu từ 1.
- `file.create()`, `file.copy()` và `unlink()` lần lượt tạo, sao chép và xóa; cần chú ý thư mục làm việc, thư mục đích và nguy cơ xóa nhầm.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp theo là [Toán tử gán, số học và quan hệ trong R](./06-toan-tu-gan-so-hoc-va-quan-he.md), nơi bạn sẽ dùng các toán tử để gán giá trị, tính toán và so sánh dữ liệu.
