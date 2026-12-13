---
id: "gda-analyze--28"
title: "SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận"
description: "Giải thích cách SUMPRODUCT nhân các giá trị tương ứng trong nhiều mảng rồi cộng tổng để tính doanh thu và lợi nhuận."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sumproduct"]
objectives:
  - "Giải thích cách SUMPRODUCT nhân các phần tử tương ứng rồi cộng các tích."
  - "Phân biệt mảng giá trị với ô riêng lẻ và nhận biết yêu cầu về kích thước các mảng."
  - "Vận dụng SUMPRODUCT để tính tổng doanh thu và lợi nhuận từ dữ liệu mẫu."
  - "Kiểm tra kết quả và nhận diện một số lỗi thường gặp khi dùng SUMPRODUCT."
prerequisites:
  - "Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS"
assessment: true
---

# SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận

> [!SUMMARY] Tóm tắt nhanh
> SUMPRODUCT nhân các giá trị tương ứng trong các mảng rồi cộng những tích đó thành một kết quả. Hàm giúp tính nhanh doanh thu hoặc lợi nhuận từ nhiều dòng dữ liệu mà không cần tạo phép nhân riêng cho từng dòng.

## 1. Tổng quan

Trong bảng tính, mỗi hàng có thể ghi số lượng bán, đơn giá và tỷ suất lợi nhuận của một sản phẩm. Để tính doanh thu tổng, ta nhân số lượng với đơn giá ở từng hàng, rồi cộng doanh thu từng sản phẩm. Làm thủ công dễ dài dòng và dễ bỏ sót hàng khi bảng thay đổi. **SUMPRODUCT** (hàm nhân rồi cộng tổng) thực hiện chuỗi phép tính đó trực tiếp trên các vùng giá trị. Bài này tiếp nối các hàm có điều kiện bằng một cách tính tổng quát hơn, rồi chuyển sang bảng tổng hợp ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích cách SUMPRODUCT nhân các phần tử tương ứng rồi cộng các tích.
- [ ] Phân biệt mảng giá trị với ô riêng lẻ và nhận biết yêu cầu về kích thước các mảng.
- [ ] Vận dụng SUMPRODUCT để tính tổng doanh thu và lợi nhuận từ dữ liệu mẫu.
- [ ] Kiểm tra kết quả và nhận diện một số lỗi thường gặp khi dùng SUMPRODUCT.

## 3. Kiến thức cần chuẩn bị

Bạn nên đã học [Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS](./02-ham-co-dieu-kien-countif-sumif-countifs-sumifs.md). Hãy nhớ rằng vùng ô có thể chứa một chuỗi giá trị theo hàng hoặc cột; hàm tổng hợp giúp biến nhiều giá trị thành một kết quả. Ở đây ta tập trung vào nhân theo từng vị trí rồi cộng, không lọc hàng theo điều kiện như SUMIF.

## 4. Thử đoán trước

1. Nếu hai vùng có ba giá trị, SUMPRODUCT ghép các giá trị như thế nào?
2. Muốn tính doanh thu, nên nhân số lượng với đơn giá hay cộng hai cột?
3. Nếu muốn tính lợi nhuận khi mỗi sản phẩm có một tỷ suất khác nhau, cần đưa thêm dữ liệu nào vào phép tính?

## 5. Kiến thức cốt lõi

### 5.1. Mảng là tập hợp giá trị

Trong hàm này, **array** (mảng) là tập hợp các giá trị được xử lý cùng nhau, thường được tham chiếu bằng một vùng ô như `B3:B7`. Mảng không phải là một ô đơn lẻ. Vùng `B3:B7` chứa năm giá trị liên tiếp; mỗi giá trị ở một vị trí tương ứng với một dòng sản phẩm.

### 5.2. Cú pháp hàm

Cú pháp tổng quát là `=SUMPRODUCT(array1, [array2], ...)`. `array1` là mảng thứ nhất; `array2` và các mảng tiếp theo là những mảng cần ghép tương ứng để tính tích. Dấu ngoặc vuông trong mô tả cú pháp cho biết đối số đó có thể tùy chọn. Khi truyền nhiều mảng, chúng cần có cùng số phần tử để phép nhân theo vị trí có ý nghĩa.

### 5.3. Cách hàm tính

Hàm lấy phần tử thứ nhất của mỗi mảng, nhân chúng với nhau; tiếp tục làm tương tự ở vị trí thứ hai, thứ ba và các vị trí còn lại. Cuối cùng, hàm cộng tất cả các tích. Với hai mảng, có thể hình dung như sau:

```mermaid
flowchart LR
    A["Giá trị cùng vị trí"] --> B["Nhân các giá trị"]
    C["Giá trị cùng vị trí"] --> B
    B --> D["Lặp lại cho mỗi vị trí"]
    D --> E["Cộng các tích"]
    E --> F["Một kết quả tổng"]
```

| Vị trí | Mảng số lượng | Mảng đơn giá | Tích |
|---|---:|---:|---:|
| 1 | 10 | 15 | 150 |
| 2 | 20 | 12 | 240 |
| 3 | 15 | 10 | 150 |
| 4 | 5 | 20 | 100 |
| 5 | 5 | 3 | 15 |

### 5.4. Dùng hàm để tính doanh thu

Nếu `B3:B7` chứa số lượng và `C3:C7` chứa đơn giá, công thức `=SUMPRODUCT(B3:B7, C3:C7)` tính tổng doanh thu. Kết quả của ví dụ là 655 đô la. Hàm đã nhân số lượng mỗi dòng với đơn giá tương ứng rồi cộng năm kết quả.

### 5.5. Thêm mảng để tính lợi nhuận

Nếu `D3:D7` chứa tỷ suất lợi nhuận của từng sản phẩm, công thức `=SUMPRODUCT(B3:B7, C3:C7, D3:D7)` nhân số lượng, đơn giá và tỷ suất ở từng hàng, sau đó cộng các khoản lợi nhuận. Tỷ suất có thể được lưu dưới dạng số thập phân, chẳng hạn `0,2` tương đương 20%.

## 6. Giải thích chi tiết

### Một phép tính cho nhiều dòng

Có thể tính từng dòng bằng các công thức riêng như `=B3*C3`, rồi cộng các kết quả. Cách đó dễ nhìn nếu bảng ngắn, nhưng khi có nhiều hàng, người dùng phải điền công thức đủ dòng và bảo đảm vùng cộng không bỏ sót kết quả. SUMPRODUCT gói thao tác nhân theo vị trí và cộng tổng trong một công thức. Nó tiết kiệm thời gian, công sức và giảm khả năng sai sót do tính hoặc cộng thủ công.

SUMPRODUCT hữu ích khi một đại lượng tổng hợp là tổng của các tích. Doanh thu là tổng của số lượng nhân đơn giá. Lợi nhuận trong ví dụ là tổng của số lượng nhân đơn giá nhân tỷ suất lợi nhuận. Công thức có thể nhận một mảng hoặc nhiều mảng; khi chỉ có một mảng, hàm cộng các giá trị trong mảng đó. Trường hợp thường gặp nhất ở đây là hai hoặc ba mảng để tạo ra các tích có ý nghĩa.

> [!TIP] Kiểm tra theo hàng
> Hãy viết ra một dòng mẫu bằng lời: số lượng × đơn giá = doanh thu dòng. Nếu thêm tỷ suất, doanh thu dòng × tỷ suất = lợi nhuận dòng. Cách diễn đạt này giúp xác định đúng thứ tự dữ liệu trong công thức.

### Kích thước, kiểu dữ liệu và giới hạn

Các mảng truyền vào nên có cùng số hàng hoặc số phần tử, cùng hướng và ứng với cùng các bản ghi. Chẳng hạn `B3:B7`, `C3:C7` và `D3:D7` đều bắt đầu ở hàng 3 và kết thúc ở hàng 7. Nếu một vùng bắt đầu ở hàng khác, hàm vẫn có thể tính theo vị trí nhưng các giá trị sẽ ghép lệch dòng, tạo ra kết quả sai mà không nhất thiết dễ nhận ra.

Hàm phù hợp với những phép tính tổng dạng tích, nhưng không thay thế mọi phép tổng hợp. Nếu cần đếm hàng đáp ứng điều kiện hoặc cộng một cột dựa trên điều kiện, COUNTIF hay SUMIF thường dễ đọc hơn. Với SUMPRODUCT, công thức dài có thể khó kiểm tra; chia nhỏ thành cột tính trung gian đôi khi minh bạch hơn cho nhóm làm việc.

> [!WARNING] Cảnh báo lệch vùng
> Trước khi tin kết quả, xác nhận các vùng bao phủ cùng những dòng và có cùng số phần tử. Một sản phẩm bị thiếu ở một mảng có thể khiến các tích không còn đại diện cho cùng sản phẩm.

Hãy kiểm tra đơn vị và cách lưu tỷ suất. Nếu dữ liệu tỷ suất được lưu dạng `20%`, giá trị số bên trong bảng tính thường là `0,2`; nếu lưu số `20` mà ý định là 20%, phép tính sẽ lớn gấp 100 lần. Cũng cần xác nhận đơn giá và số lượng là số, không phải chuỗi văn bản. Định dạng hiển thị tiền tệ không tự thay đổi phép tính, nhưng nhãn đơn vị cần nhất quán để diễn giải tổng kết quả.

## 7. Ví dụ minh họa

Giả sử bảng có năm sản phẩm; `B3:B7` là số lượng, `C3:C7` là đơn giá đô la, và `D3:D7` là tỷ suất lợi nhuận.

| Hàng | Số lượng (B) | Đơn giá đô la (C) | Tỷ suất (D) |
|---|---:|---:|---:|
| 3 | 10 | 15 | 0,2 |
| 4 | 20 | 12 | 0,1 |
| 5 | 15 | 10 | 0,25 |
| 6 | 5 | 20 | 0,3 |
| 7 | 5 | 3 | 0,5 |

**Bước 1: tính doanh thu tổng.** Nhân mỗi số lượng với đơn giá cùng hàng:

- Hàng 3: 10 × 15 = 150 đô la.
- Hàng 4: 20 × 12 = 240 đô la.
- Hàng 5: 15 × 10 = 150 đô la.
- Hàng 6: 5 × 20 = 100 đô la.
- Hàng 7: 5 × 3 = 15 đô la.

Cộng các tích: 150 + 240 + 150 + 100 + 15 = 655 đô la. Trong bảng tính, nhập `=SUMPRODUCT(B3:B7, C3:C7)`. Mỗi phần tử của vùng số lượng ghép với phần tử cùng vị trí trong vùng đơn giá.

**Bước 2: tính lợi nhuận tổng.** Nhân doanh thu từng hàng với tỷ suất tương ứng:

- Hàng 3: 10 × 15 × 0,2 = 30 đô la.
- Hàng 4: 20 × 12 × 0,1 = 24 đô la.
- Hàng 5: 15 × 10 × 0,25 = 37,5 đô la.
- Hàng 6: 5 × 20 × 0,3 = 30 đô la.
- Hàng 7: 5 × 3 × 0,5 = 7,5 đô la.

Cộng các khoản: 30 + 24 + 37,5 + 30 + 7,5 = 129 đô la. Công thức là `=SUMPRODUCT(B3:B7, C3:C7, D3:D7)`. Kiểm tra đơn vị: kết quả là tiền vì số lượng nhân đơn giá tạo tiền, còn tỷ suất là hệ số không có đơn vị.

## 8. Thực hành

Một cửa hàng có ba mặt hàng. Số lượng lần lượt là 4, 6, 2; đơn giá lần lượt là 8, 5, 12 đô la; tỷ suất lợi nhuận là 0,25; 0,2; 0,5.

- [ ] Viết công thức SUMPRODUCT để tính tổng doanh thu.
- [ ] Tính doanh thu từng mặt hàng và tổng doanh thu bằng tay.
- [ ] Viết công thức SUMPRODUCT để tính tổng lợi nhuận.
- [ ] Tính lợi nhuận từng mặt hàng và kiểm tra kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Doanh thu theo từng mặt hàng là 4 × 8 = 32 đô la, 6 × 5 = 30 đô la và 2 × 12 = 24 đô la. Tổng doanh thu là 86 đô la, công thức là `=SUMPRODUCT(A2:A4, B2:B4)` nếu số lượng nằm ở A2:A4 và đơn giá ở B2:B4.

Lợi nhuận từng mặt hàng là 32 × 0,25 = 8 đô la, 30 × 0,2 = 6 đô la và 24 × 0,5 = 12 đô la. Tổng lợi nhuận là 26 đô la. Nếu tỷ suất nằm ở C2:C4, công thức là `=SUMPRODUCT(A2:A4, B2:B4, C2:C4)`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mảng với ô** — mảng là tập hợp giá trị, thường là một vùng như `B3:B7`; ô `B3` chỉ là một phần tử.
- **Nhầm nhân cộng theo vị trí với cộng hai cột** — SUMPRODUCT nhân các giá trị cùng vị trí rồi cộng tích; nó không cộng thẳng số lượng với đơn giá.
- **Nhầm doanh thu với lợi nhuận** — doanh thu dùng số lượng × đơn giá; muốn tính lợi nhuận theo tỷ suất cần nhân thêm tỷ suất tương ứng.
- **Nhầm định dạng phần trăm với giá trị phần trăm** — hiển thị `20%` thường biểu diễn giá trị `0,2`; số `20` lại là hai mươi, nên có thể làm lợi nhuận sai lệch lớn.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích thế nào là một mảng trong ví dụ bảng tính này.
2. Hãy mô tả bằng lời thứ tự các bước mà SUMPRODUCT thực hiện.
3. Hãy nêu vì sao các vùng dữ liệu cần ứng với cùng những hàng sản phẩm.
4. Hãy giải thích khi nào công thức có thêm mảng tỷ suất lợi nhuận.

## 11. Câu hỏi ôn tập

### Câu 1

SUMPRODUCT thực hiện phép tính nào với hai mảng có cùng số phần tử?

A. Cộng các phần tử cùng vị trí rồi nhân tổng  
B. Nhân các phần tử cùng vị trí rồi cộng các tích  
C. Chỉ nhân tổng của mảng thứ nhất với tổng mảng thứ hai  
D. Đếm số phần tử khác không trong hai mảng  

**Đáp án:** B. **Giải thích:** Hàm tạo tích từ các giá trị cùng vị trí rồi cộng những tích đó. A đảo thứ tự phép toán, C nhân hai tổng thay vì cộng tích theo từng cặp, còn D là phép đếm.

### Câu 2

Vùng nào là một mảng trong bảng tính?

A. Chỉ một ô đang được chọn  
B. Tên của một trang tính  
C. Một tập hợp giá trị như `B3:B7`  
D. Một nhãn văn bản đứng ngoài bảng  

**Đáp án:** C. **Giải thích:** Một vùng như `B3:B7` chứa tập hợp giá trị được xử lý theo vị trí. Một ô đơn lẻ có thể chứa một giá trị nhưng không phải ý nghĩa của mảng trong ví dụ này; tên trang tính và nhãn không phải vùng dữ liệu.

### Câu 3

Công thức nào tính doanh thu tổng khi số lượng ở `B3:B7` và đơn giá ở `C3:C7`?

A. `=SUMPRODUCT(B3:B7, C3:C7)`  
B. `=SUM(B3:B7, C3:C7)`  
C. `=COUNTIF(B3:B7, C3:C7)`  
D. `=SUMPRODUCT(B3:B7, D3:D7)`  

**Đáp án:** A. **Giải thích:** A nhân số lượng và đơn giá tương ứng rồi cộng doanh thu. B chỉ cộng các giá trị, C không tính doanh thu, D dùng vùng D thay cho đơn giá ở C.

### Câu 4

Muốn tính lợi nhuận tổng theo số lượng, đơn giá và tỷ suất ở các cột B, C, D, công thức nào phù hợp?

A. `=SUM(B3:B7, C3:C7, D3:D7)`  
B. `=SUMPRODUCT(B3:B7, C3:C7)`  
C. `=SUMPRODUCT(B3:B7, D3:D7)`  
D. `=SUMPRODUCT(B3:B7, C3:C7, D3:D7)`  

**Đáp án:** D. **Giải thích:** D nhân cả ba giá trị cùng hàng để có lợi nhuận từng sản phẩm rồi cộng lại. A chỉ cộng, B mới tính doanh thu, C bỏ đơn giá.

### Câu 5

Chọn tất cả điều cần kiểm tra trước khi dùng SUMPRODUCT với nhiều vùng. (chọn nhiều)

A. Các vùng có cùng số phần tử  
B. Các vùng đại diện cho cùng hàng dữ liệu  
C. Các vùng phải có cùng màu nền  
D. Tỷ suất được lưu đúng dạng số mong muốn  

**Đáp án:** A, B, D. **Giải thích:** Cùng kích thước và cùng bản ghi giúp ghép đúng theo vị trí; tỷ suất cần được lưu đúng giá trị. Màu nền không ảnh hưởng đến phép tính.

### Câu 6

Đúng hay sai: `=SUMPRODUCT(B3:B7, C3:C6)` bảo đảm ghép đủ năm sản phẩm nếu vùng thứ hai chỉ có bốn giá trị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai vùng không cùng số phần tử nên không mô tả cùng tập sản phẩm. Cần sửa phạm vi để các mảng tương ứng cùng kích thước.

### Câu 7

Một hàng có số lượng 5, đơn giá 20 đô la và tỷ suất lợi nhuận 0,3. Lợi nhuận hàng đó là bao nhiêu?

A. 100 đô la  
B. 30 đô la  
C. 15 đô la  
D. 25 đô la  

**Đáp án:** B. **Giải thích:** Doanh thu là 5 × 20 = 100 đô la; lợi nhuận là 100 × 0,3 = 30 đô la. A là doanh thu, C và D không khớp phép tính.

### Câu 8

Hãy nêu bằng một hoặc hai câu cách SUMPRODUCT tính tổng lợi nhuận từ số lượng, đơn giá và tỷ suất.

**Đáp án:** Hàm nhân số lượng, đơn giá và tỷ suất ở từng hàng để tính lợi nhuận từng sản phẩm. Sau đó, hàm cộng tất cả lợi nhuận đó thành tổng.

## 12. Tóm tắt kiến thức

- Mảng là tập hợp giá trị, chẳng hạn một vùng ô như `B3:B7`.
- SUMPRODUCT nhân các phần tử tương ứng trong những mảng rồi cộng các tích.
- `=SUMPRODUCT(B3:B7, C3:C7)` tính doanh thu tổng từ số lượng và đơn giá.
- Thêm mảng tỷ suất vào công thức sẽ tính tổng lợi nhuận theo từng sản phẩm.
- Kiểm tra kích thước vùng, sự tương ứng giữa các hàng, kiểu dữ liệu và cách lưu tỷ suất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích](./04-bang-tong-hop-pivot-khai-niem-va-thanh-phan.md) để học cách sắp xếp và tóm tắt dữ liệu theo nhiều chiều.
