---
id: "gda-analyze--27"
title: "Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS"
description: "Chọn và vận dụng bốn hàm có điều kiện để đếm bản ghi hoặc cộng giá trị theo một hay nhiều tiêu chí."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "ham-co-dieu-kien"]
objectives:
  - "Giải thích vai trò của COUNTIF, SUMIF, COUNTIFS và SUMIFS."
  - "So sánh cách truyền phạm vi, điều kiện và phạm vi tính tổng của bốn hàm."
  - "Vận dụng hàm phù hợp để đếm hoặc cộng dữ liệu theo một hay nhiều tiêu chí."
  - "Kiểm tra tính nhất quán của các phạm vi và diễn giải kết quả."
prerequisites:
  - "Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF"
assessment: true
---

# Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS

> [!SUMMARY] Tóm tắt nhanh
> Các hàm có điều kiện giúp trả lời câu hỏi như “có bao nhiêu đơn hàng đạt tiêu chí?” hoặc “tổng doanh thu của nhóm nào đó là bao nhiêu?”. Bài này phân biệt lúc cần đếm và lúc cần cộng, với một hay nhiều điều kiện.

## 1. Tổng quan

Một bảng dữ liệu có thể chứa hàng trăm giao dịch, nhưng câu hỏi phân tích thường nhắm vào một nhóm cụ thể. Thay vì lọc thủ công rồi đếm hoặc cộng, ta có thể để công thức kiểm tra tiêu chí trên từng hàng. Bài này tiếp nối việc dùng công thức và hàm IF trong [Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF](./01-cong-thuc-fill-handle-tang-truong-average-min-max-va-if.md). Bốn hàm ở đây là công cụ tính nhanh trên dữ liệu dạng bảng; điều quan trọng là đặt đúng thứ tự đối số và giữ các phạm vi cùng kích thước.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của COUNTIF, SUMIF, COUNTIFS và SUMIFS.
- [ ] So sánh cách truyền phạm vi, điều kiện và phạm vi tính tổng của bốn hàm.
- [ ] Vận dụng hàm phù hợp để đếm hoặc cộng dữ liệu theo một hay nhiều tiêu chí.
- [ ] Kiểm tra tính nhất quán của các phạm vi và diễn giải kết quả.

## 3. Kiến thức cần chuẩn bị

Nên biết công thức bắt đầu bằng dấu bằng, cách tham chiếu ô và cách đọc bảng có hàng tiêu đề. Trong [Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF](./01-cong-thuc-fill-handle-tang-truong-average-min-max-va-if.md), bạn đã gặp các phép tính trên phạm vi và hàm IF để xét điều kiện. Hãy nhớ rằng một hàng thường biểu diễn một bản ghi; các giá trị trên cùng hàng thuộc về cùng đối tượng hoặc giao dịch.

## 4. Thử đoán trước

1. Nếu muốn biết có bao nhiêu sản phẩm thuộc danh mục “Táo”, bạn cần hàm đếm hay hàm cộng?
2. Nếu chỉ cộng doanh thu của các giao dịch có trạng thái “Đã giao”, phạm vi nào cần được kiểm tra và phạm vi nào được cộng?
3. Nếu giao dịch phải đồng thời thuộc “Táo” và có doanh thu trên một ngưỡng, nên dùng một tiêu chí hay nhiều tiêu chí?

## 5. Kiến thức cốt lõi

### 5.1. Điều kiện biến câu hỏi thành phép tính

**Criteria** (điều kiện) là quy tắc xác định ô hoặc hàng nào được đưa vào kết quả. Điều kiện có thể là số, văn bản hoặc biểu thức so sánh như lớn hơn, nhỏ hơn, bằng hay khác. Trong công thức bảng tính, biểu thức so sánh thường đặt trong dấu nháy kép, chẳng hạn `">50"`, `">=10"`, `"=Apple"` hoặc `"<>Đã hủy"`.

Dấu `>` nghĩa là lớn hơn; `<` là nhỏ hơn; `=` là bằng; `<>` là khác. Khi điều kiện chỉ là văn bản như `"Apple"`, bảng tính đối chiếu nội dung ô với văn bản đó.

### 5.2. Chọn hàm theo mục tiêu

**COUNTIF** (đếm có điều kiện) đếm số ô thỏa mãn một điều kiện. **SUMIF** (tính tổng có điều kiện) cộng giá trị tương ứng khi một điều kiện được thỏa mãn. Chữ S trong **COUNTIFS** và **SUMIFS** biểu thị khả năng áp dụng nhiều cặp phạm vi–điều kiện. Tất cả điều kiện trong các hàm này phải đúng đồng thời để một hàng được tính.

| Hàm | Mục tiêu | Cấu trúc đối số |
|---|---|---|
| COUNTIF | Đếm theo một điều kiện | `COUNTIF(range, criteria)` |
| SUMIF | Cộng theo một điều kiện | `SUMIF(range, criteria, [sum_range])` |
| COUNTIFS | Đếm theo nhiều điều kiện | `COUNTIFS(range1, criteria1, range2, criteria2, ...)` |
| SUMIFS | Cộng theo nhiều điều kiện | `SUMIFS(sum_range, range1, criteria1, range2, criteria2, ...)` |

### 5.3. COUNTIF: đếm một tiêu chí

Cú pháp là `=COUNTIF(range, criteria)`. `range` là phạm vi các ô cần kiểm tra; `criteria` là điều kiện. Ví dụ, `=COUNTIF(A1:A10, ">50")` đếm các ô trong A1:A10 có giá trị lớn hơn 50. Có thể thay điều kiện bằng `">=10"`, `"Apple"` hoặc một số phù hợp. Cần nêu rõ phạm vi trước, chọn tiêu chí, rồi nhập công thức vào ô kết quả.

### 5.4. SUMIF: cộng theo một tiêu chí

Cú pháp là `=SUMIF(range, criteria, [sum_range])`. Hai đối số đầu xác định phạm vi kiểm tra và điều kiện. `sum_range` là phạm vi cần cộng; đây là đối số tùy chọn. Nếu bỏ qua, hàm cộng các giá trị ngay trong `range`.

Ví dụ, `=SUMIF(A1:A10, ">50", B1:B10)` kiểm tra A1:A10 và cộng các giá trị cùng hàng ở B1:B10 khi ô cột A lớn hơn 50. Hãy cung cấp `sum_range` khi điều kiện nằm ở cột khác với cột số cần cộng.

### 5.5. COUNTIFS và SUMIFS: nhiều tiêu chí đồng thời

COUNTIFS nhận từng cặp phạm vi và điều kiện. Ví dụ, `=COUNTIFS(A1:A10, ">50", B1:B10, "<20")` đếm những hàng mà cột A lớn hơn 50 và cột B nhỏ hơn 20. Các cặp được nối theo quan hệ “và”: tất cả phải đúng.

SUMIFS cũng kiểm tra nhiều cặp, nhưng cộng một phạm vi kết quả. Cú pháp của nó bắt đầu bằng `sum_range`: `=SUMIFS(sum_range, range1, criteria1, range2, criteria2, ...)`. Chẳng hạn, `=SUMIFS(C1:C10, A1:A10, ">50", B1:B10, "<20")` cộng C1:C10 ở các hàng thỏa cả hai điều kiện. Đây là khác biệt thứ tự quan trọng so với SUMIF.

### 5.6. Quy trình dựng công thức

Dùng quy trình ngắn sau để tránh nhầm đối số:

```mermaid
flowchart TD
    A["Xác định cần đếm hay cộng"] --> B["Chọn một hay nhiều tiêu chí"]
    B --> C["Chọn phạm vi kiểm tra"]
    C --> D["Ghép từng phạm vi với điều kiện"]
    D --> E["Chọn phạm vi cộng nếu cần"]
    E --> F["Kiểm tra kích thước phạm vi"]
```

Nếu câu hỏi yêu cầu số lượng bản ghi, chọn COUNTIF hoặc COUNTIFS. Nếu câu hỏi yêu cầu tổng tiền, chọn SUMIF hoặc SUMIFS. Sau đó xác định điều kiện, phạm vi chứa điều kiện và phạm vi chứa giá trị cần cộng.

## 6. Giải thích chi tiết

Bốn hàm khác nhau trên hai trục: đếm hay cộng, một hay nhiều điều kiện. Với một điều kiện trên cùng cột cần cộng, SUMIF có thể bỏ `sum_range`; với nhiều điều kiện, SUMIFS luôn nêu phạm vi cộng đầu tiên. Đừng chọn hàm chỉ vì tên gần giống; hãy viết câu hỏi bằng lời trước, ví dụ “đếm giao dịch có trạng thái X” hoặc “cộng doanh thu ở các hàng có trạng thái X”.

Các phạm vi điều kiện và phạm vi cộng cần tương ứng theo từng hàng. Nếu điều kiện xét A2:A20 nhưng vùng doanh thu là C2:C19, các hàng bị lệch và kết quả có thể sai hoặc công thức báo lỗi. Khi thêm dữ liệu mới, kiểm tra rằng phạm vi công thức đã bao gồm các hàng mới.

> [!TIP] Mẹo
> Đọc công thức từ trái sang phải và gọi tên từng đối số bằng lời. Với SUMIFS, hãy tự nhắc “cộng trước, rồi mới điều kiện” để không đặt nhầm phạm vi tổng vào vị trí kiểm tra.

> [!WARNING] Cảnh báo
> Điều kiện so sánh như `">50"` cần dấu nháy kép. Nếu tiêu chí lấy từ ô, có thể ghép toán tử với tham chiếu, ví dụ `">"&E1`. Văn bản phải khớp với dữ liệu; khoảng trắng thừa hoặc cách viết khác nhau có thể làm thiếu kết quả.

COUNTIFS và SUMIFS áp dụng các điều kiện đồng thời, không phải lựa chọn một trong các điều kiện. Nếu muốn “A hoặc B”, thường cần cộng kết quả của hai phép đếm/tổng riêng và kiểm tra khả năng một hàng thỏa cả hai để tránh đếm trùng. Ngoài ra, COUNTIF/COUNTIFS đếm ô thỏa tiêu chí, không phải lúc nào cũng đồng nghĩa với đếm đối tượng duy nhất; nếu mỗi đối tượng có nhiều hàng thì mỗi hàng được tính.

> [!NOTE] Ghi chú
> Excel và Google Sheets có thể dùng dấu chấm phẩy thay dấu phẩy để phân cách đối số tùy cài đặt vùng. Nếu công thức báo lỗi cú pháp, hãy kiểm tra dấu phân cách của bảng tính đang dùng.

## 7. Ví dụ minh họa

Giả sử đây là bảng giao dịch nhỏ. Cột A là sản phẩm, cột B là khu vực, cột C là doanh thu.

| Hàng | Sản phẩm (A) | Khu vực (B) | Doanh thu (C) |
|---|---|---|---:|
| 2 | Táo | Bắc | 60 |
| 3 | Chuối | Nam | 40 |
| 4 | Táo | Nam | 80 |
| 5 | Táo | Bắc | 30 |
| 6 | Chuối | Bắc | 70 |

Ta dùng bốn câu hỏi để thấy rõ sự khác nhau:

1. Đếm số giao dịch có sản phẩm Táo: `=COUNTIF(A2:A6, "Táo")`. Ba hàng 2, 4, 5 thỏa điều kiện, nên kết quả là **3**.
2. Cộng doanh thu khi sản phẩm là Táo: `=SUMIF(A2:A6, "Táo", C2:C6)`. Cộng 60 + 80 + 30, kết quả **170**.
3. Đếm giao dịch sản phẩm Táo ở khu vực Bắc: `=COUNTIFS(A2:A6, "Táo", B2:B6, "Bắc")`. Hàng 2 và 5 thỏa cả hai điều kiện, kết quả **2**.
4. Cộng doanh thu của Táo ở khu vực Bắc: `=SUMIFS(C2:C6, A2:A6, "Táo", B2:B6, "Bắc")`. Cộng 60 + 30, kết quả **90**.

Cách giải từng bước: xác định mục tiêu là đếm hay cộng; xác định một hay hai tiêu chí; đặt phạm vi sản phẩm cạnh tiêu chí Táo, phạm vi khu vực cạnh tiêu chí Bắc; với hàm tổng, đặt C2:C6 làm phạm vi cộng. Tất cả phạm vi ở ví dụ đều gồm năm hàng dữ liệu, nên mỗi vị trí hàng được đối chiếu đúng.

## 8. Thực hành

Một cửa hàng ghi giao dịch từ hàng 2 đến hàng 7. Cột A là loại hàng, B là kênh bán, C là số tiền.

| Hàng | Loại hàng (A) | Kênh (B) | Số tiền (C) |
|---|---|---|---:|
| 2 | Sách | Web | 25 |
| 3 | Bút | Cửa hàng | 10 |
| 4 | Sách | Cửa hàng | 40 |
| 5 | Sách | Web | 15 |
| 6 | Bút | Web | 30 |
| 7 | Sách | Cửa hàng | 20 |

Hãy tự viết công thức cho bốn yêu cầu: đếm số giao dịch sách; tính tổng tiền từ sách; đếm giao dịch sách bán qua Web; tính tổng tiền của sách bán qua Web.

- [ ] Chọn hàm theo mục tiêu đếm hay cộng.
- [ ] Ghép tiêu chí với đúng cột kiểm tra.
- [ ] Đảm bảo các phạm vi đều phủ hàng 2 đến hàng 7.
- [ ] Tính nhẩm kết quả để kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Đếm giao dịch sách: `=COUNTIF(A2:A7, "Sách")` → **4**.
- Cộng tiền từ sách: `=SUMIF(A2:A7, "Sách", C2:C7)` → 25 + 40 + 15 + 20 = **100**.
- Đếm sách bán qua Web: `=COUNTIFS(A2:A7, "Sách", B2:B7, "Web")` → **2**.
- Cộng tiền sách bán qua Web: `=SUMIFS(C2:C7, A2:A7, "Sách", B2:B7, "Web")` → 25 + 15 = **40**.

</details>

## 9. Những lỗi thường gặp

- **Nhầm COUNTIF với SUMIF** — COUNTIF trả về số ô/hàng thỏa điều kiện; SUMIF trả về tổng các giá trị tương ứng.
- **Nhầm phạm vi kiểm tra với phạm vi cộng** — `range` xác định nơi xét điều kiện; `sum_range` chứa các số được cộng.
- **Nhầm thứ tự SUMIF với SUMIFS** — SUMIF bắt đầu bằng phạm vi kiểm tra; SUMIFS bắt đầu bằng phạm vi cộng.
- **Nhầm nhiều điều kiện là “hoặc”** — COUNTIFS/SUMIFS yêu cầu tất cả cặp điều kiện cùng đúng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho các gợi ý sau:

1. Nêu khác biệt giữa đếm có điều kiện và cộng có điều kiện.
2. Mô tả cách dùng COUNTIF để đếm ô lớn hơn 50.
3. Giải thích vì sao SUMIFS đặt phạm vi cộng ở đối số đầu tiên.
4. Nêu một cách kiểm tra công thức dùng nhiều phạm vi có đang ghép đúng hàng hay không.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần đếm số ô trong A1:A10 có giá trị lớn hơn 50. Công thức nào phù hợp?

A. `=COUNTIF(A1:A10, ">50")`  
B. `=SUMIF(A1:A10, ">50")`  
C. `=COUNTIFS(A1:A10, ">50", B1:B10, "<20")`  
D. `=SUMIFS(A1:A10, ">50")`  

**Đáp án:** A. **Giải thích:** COUNTIF đếm theo một tiêu chí. B và D là hàm cộng; C thêm điều kiện thứ hai không được yêu cầu.

### Câu 2

Cột A chứa loại sản phẩm, cột B chứa doanh thu. Bạn muốn cộng doanh thu ở B khi A là “Táo”. Công thức nào đúng?

A. `=SUMIF(B1:B10, "Táo", A1:A10)`  
B. `=SUMIF(A1:A10, "Táo", B1:B10)`  
C. `=COUNTIF(A1:A10, "Táo")`  
D. `=SUMIFS(A1:A10, "Táo", B1:B10)`  

**Đáp án:** B. **Giải thích:** SUMIF nhận phạm vi điều kiện, tiêu chí, rồi phạm vi cộng. A đảo hai phạm vi; C chỉ đếm; D không theo thứ tự đối số SUMIFS.

### Câu 3

Cột A là sản phẩm, B là khu vực, C là doanh thu. Muốn cộng doanh thu của Táo tại khu vực Bắc, chọn công thức nào?

A. `=COUNTIFS(A2:A10, "Táo", B2:B10, "Bắc")`  
B. `=SUMIF(A2:A10, "Táo", C2:C10)`  
C. `=SUMIFS(C2:C10, A2:A10, "Táo", B2:B10, "Bắc")`  
D. `=SUMIFS(A2:A10, "Táo", B2:B10, "Bắc", C2:C10)`  

**Đáp án:** C. **Giải thích:** C cộng cột doanh thu khi cả sản phẩm lẫn khu vực khớp. A đếm; B bỏ qua khu vực; D đặt các đối số sai thứ tự.

### Câu 4

Cột A là giá trị, B là số lượng. Muốn đếm các hàng có A lớn hơn 50 và B nhỏ hơn 20, công thức là `=COUNTIFS(A1:A10, ">50", B1:B10, "<20")`. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** COUNTIFS nhận cặp phạm vi–tiêu chí theo thứ tự và đếm hàng thỏa cả hai điều kiện.

### Câu 5

Chọn tất cả nhận định đúng về SUMIF và SUMIFS. (Chọn nhiều)

A. SUMIF có thể bỏ sum_range; khi đó hàm cộng các ô trong range.  
B. SUMIFS đặt sum_range ở đối số đầu tiên.  
C. SUMIFS mặc định hiểu các điều kiện là “hoặc”.  
D. SUMIF luôn cần ít nhất hai cặp điều kiện.  

**Đáp án:** A, B. **Giải thích:** A mô tả đối số tùy chọn của SUMIF; B đúng về thứ tự SUMIFS. C sai vì các điều kiện được áp dụng đồng thời; D sai vì SUMIF dùng một tiêu chí.

### Câu 6

Bạn cần đếm đơn hàng có trạng thái “Đã giao” và giá trị trên 100. Hãy nêu hàm nên dùng và giải thích ngắn cách ghép phạm vi với tiêu chí.

**Đáp án:** Dùng COUNTIFS vì có hai điều kiện. Ghép phạm vi trạng thái với tiêu chí “Đã giao”, rồi ghép phạm vi giá trị với tiêu chí lớn hơn 100; hàm chỉ đếm các hàng thỏa cả hai.

### Câu 7

Một công thức SUMIFS kiểm tra phạm vi A2:A20 nhưng cộng phạm vi C2:C19. Nêu vấn đề có thể xảy ra và cách sửa.

**Đáp án:** Các phạm vi không tương ứng cùng số hàng, nên công thức có thể báo lỗi hoặc ghép dữ liệu không đúng. Sửa để phạm vi cộng cũng bao phủ đúng các hàng tương ứng, chẳng hạn C2:C20.

## 12. Tóm tắt kiến thức

- COUNTIF đếm ô theo một điều kiện; COUNTIFS đếm khi nhiều điều kiện đồng thời đúng.
- SUMIF cộng giá trị theo một điều kiện; SUMIFS cộng theo nhiều điều kiện đồng thời.
- SUMIF có thứ tự `range, criteria, [sum_range]`; SUMIFS bắt đầu bằng `sum_range`.
- Ghép phạm vi kiểm tra và phạm vi cộng đúng hàng, đúng kích thước.
- Tiêu chí có thể là văn bản, số hoặc biểu thức so sánh như `">50"`.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận](./03-sumproduct-va-tinh-loi-nhuan.md) để tìm hiểu cách nhân các giá trị tương ứng theo hàng rồi cộng kết quả.
