---
id: "gda-analyze--26"
title: "Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF"
description: "Dùng công thức bảng tính để tính chênh lệch, tỷ lệ tăng trưởng, trung bình, giá trị biên và phân loại kết quả theo điều kiện."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "cong-thuc-bang-tinh", "ham-thong-ke"]
objectives:
  - "Giải thích vai trò của công thức và Fill Handle khi tính toán trên nhiều dòng dữ liệu."
  - "Tính chênh lệch và tỷ lệ tăng trưởng doanh số giữa hai năm liên tiếp."
  - "Vận dụng AVERAGE, MIN, MAX và IF với phạm vi ô phù hợp."
  - "Phân biệt giá trị số với cách định dạng và kiểm tra kết quả tính toán."
prerequisites:
  - "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
assessment: true
---

# Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF

> [!SUMMARY] Tóm tắt nhanh
> Bài học hướng dẫn tự động hóa các phép tính lặp lại trong bảng tính, từ chênh lệch và tỷ lệ tăng trưởng đến trung bình, giá trị nhỏ nhất, lớn nhất và phân loại bằng điều kiện. Nắm được cách chọn đúng ô, kéo công thức và kiểm tra ý nghĩa kết quả giúp phân tích dữ liệu nhất quán hơn.

## 1. Tổng quan

Trong đời sống, ta thường tính tiền tip hoặc cân đối ngân sách bằng trí nhớ, giấy bút, máy tính trên điện thoại hay một cách tính nhanh. Khi phân tích dữ liệu, phép tính có thể phức tạp hơn và áp dụng lên nhiều dòng số liệu, nên làm thủ công dễ tốn thời gian và phát sinh sai sót. Công thức trong bảng tính giúp tính tự động; Fill Handle giúp áp dụng công thức cho nhiều ô. Đây là bài đầu của Module 4, tập trung vào các phép tính căn bản trước khi học những hàm có điều kiện và bảng tổng hợp.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của công thức và Fill Handle khi tính toán trên nhiều dòng dữ liệu.
- [ ] Tính chênh lệch và tỷ lệ tăng trưởng doanh số giữa hai năm liên tiếp.
- [ ] Vận dụng AVERAGE, MIN, MAX và IF với phạm vi ô phù hợp.
- [ ] Phân biệt giá trị số với cách định dạng và kiểm tra kết quả tính toán.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 3: thuật ngữ và đề kiểm tra](../03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/08-on-tap-module-3.md). Bảng tính tổ chức dữ liệu thành hàng và cột; mỗi ô có địa chỉ như `N3`. Phạm vi `B2:B6` nghĩa là các ô từ B2 đến B6, bao gồm cả hai đầu.

## 4. Thử đoán trước

1. Nếu doanh số năm nay là 120 và năm trước là 100, chênh lệch và tỷ lệ tăng trưởng là bao nhiêu?
2. Điều gì có thể xảy ra nếu kéo công thức xuống nhưng tham chiếu trong công thức bị chọn sai?
3. Hàm nào cho biết giá trị thấp nhất trong một nhóm số: AVERAGE, MIN hay MAX?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần công thức

**Formula** (công thức) là biểu thức tính toán trong bảng tính. Công thức thường bắt đầu bằng dấu `=` và có thể dùng số, phép toán hoặc tham chiếu ô. Thay vì tính thủ công từng hàng, ta nhập công thức một lần rồi áp dụng cho các dòng còn lại. Cách này tiết kiệm công sức và giảm sai sót khi làm với nhiều dữ liệu, nhưng công thức chỉ đáng tin khi tham chiếu và dữ liệu đầu vào đúng.

Các phép tính đời thường như tính tiền tip hoặc cân đối ngân sách có thể làm bằng trí nhớ, giấy và bút, máy tính trên điện thoại, hoặc cách tính nhanh để đơn giản hóa thao tác. Với phân tích dữ liệu, nhà phân tích thường cần xử lý phép tính phức tạp hơn trên lượng số liệu lớn. Bảng tính và phần mềm phân tích chuyên dụng hỗ trợ xử lý đó.

### 5.2. Fill Handle và công thức tăng trưởng

**Fill Handle** (núm điều khiển điền) là hộp nhỏ ở góc dưới bên phải ô đang chọn. Kéo núm này xuống hoặc sang bên để sao chép công thức cho các ô khác. Ví dụ, sau khi tính tổng doanh số năm 2011, có thể kéo công thức để tính cho các năm tiếp theo. Bảng tính thường tự điều chỉnh tham chiếu tương đối theo vị trí mới.

**Growth** (mức tăng) là phần chênh lệch giữa doanh số năm sau và năm trước. **Growth rate** (tỷ lệ tăng trưởng) là chênh lệch chia cho doanh số năm trước. Hai khái niệm trả lời hai câu hỏi khác nhau: tăng thêm bao nhiêu đơn vị và mức tăng chiếm bao nhiêu phần trăm so với nền ban đầu.

| Đại lượng | Cách tính | Ý nghĩa |
|---|---|---|
| Chênh lệch | Doanh số năm sau trừ năm trước | Số đơn vị tăng hoặc giảm |
| Tỷ lệ tăng trưởng | Chênh lệch chia doanh số năm trước | Mức thay đổi tương đối so với năm trước |

### 5.3. AVERAGE, MIN và MAX

**AVERAGE** (trung bình cộng) tính giá trị trung bình của các số trong phạm vi. Ví dụ `=AVERAGE(B2:B11)` lấy trung bình các giá trị từ B2 đến B11. **MIN** (giá trị nhỏ nhất) tìm số nhỏ nhất, chẳng hạn `=MIN(B2:B6)`. **MAX** (giá trị lớn nhất) tìm số lớn nhất, chẳng hạn `=MAX(B2:B6)`.

Các hàm này tóm tắt một nhóm số theo những cách khác nhau. Trung bình mô tả mức điển hình theo phép tính cộng rồi chia; MIN và MAX cho biết hai đầu thấp và cao của phạm vi. Khi kéo hàm AVERAGE sang cột kế bên để tính cho tháng khác, hãy xác nhận phạm vi đã dịch đúng sang dữ liệu tháng đó.

### 5.4. IF và điều kiện

**IF** (hàm nếu) trả về một kết quả khi điều kiện đúng và một kết quả khác khi điều kiện sai. Cú pháp là `=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)`. Điều kiện là biểu thức logic cho kết quả TRUE (đúng) hoặc FALSE (sai). Ví dụ `=IF(A1>10, "Lớn hơn 10", "Nhỏ hơn hoặc bằng 10")`: nếu A1 lớn hơn 10 thì hiển thị “Lớn hơn 10”; nếu không, hiển thị “Nhỏ hơn hoặc bằng 10”.

### 5.5. Định dạng giúp đọc dữ liệu

**Conditional formatting** (định dạng có điều kiện) làm nổi bật dữ liệu khi thỏa điều kiện cụ thể, giúp người đọc nhận ra giá trị đáng chú ý nhanh hơn. Đây là cách trình bày trực quan; nó không thay phép tính và không thay đổi bản chất giá trị trong ô. Với tỷ lệ tăng trưởng, nút **Percent Style** (định dạng phần trăm) hiển thị giá trị theo dạng phần trăm để dễ đọc.

## 6. Giải thích chi tiết

### Chọn đúng phép tính

Giả sử cột N chứa doanh số từng năm, mỗi hàng là một năm và các năm được sắp xếp liên tiếp. Ở hàng 3, công thức `=N3-N2` lấy doanh số năm ở hàng 3 trừ doanh số năm trước ở hàng 2. Nếu kết quả dương, doanh số tăng; nếu âm, doanh số giảm. Nếu cần tỷ lệ, chia phần chênh lệch đó cho doanh số năm trước.

Trong ví dụ dùng cột O để lưu chênh lệch, tỷ lệ có thể tính bằng `=O3/N2`. Nếu chưa có cột chênh lệch riêng, có thể tính trực tiếp bằng `(N3-N2)/N2`. Mẫu số phải là doanh số năm trước vì câu hỏi là mức thay đổi so với nền trước đó. Khi doanh số năm trước bằng 0, phép chia không có kết quả tỷ lệ hữu hạn; cần xử lý riêng hoặc trình bày là không xác định thay vì ép một tỷ lệ gây hiểu nhầm.

### Tham chiếu và sao chép

Khi kéo Fill Handle, bảng tính sao chép công thức và thường dịch địa chỉ ô theo hướng kéo. Vì vậy, công thức ở dòng kế tiếp tham chiếu đến cặp hàng kế tiếp. Điều này hữu ích với bảng có cùng cấu trúc, nhưng người học cần kiểm tra vài ô đầu và cuối để chắc rằng phạm vi không bị lệch. Nếu một công thức tổng doanh số năm 2011 được sao chép sang cột hoặc hàng kế tiếp, hãy xem liệu tham chiếu đã đi theo đúng bố cục dữ liệu chưa.

> [!TIP] Kiểm tra nhanh
> Chọn ô có công thức sau khi kéo và đọc thanh công thức. Đối chiếu từng địa chỉ ô với hàng hoặc cột chứa dữ liệu cần tính, thay vì chỉ nhìn con số kết quả.

### Trung bình và các giá trị biên

AVERAGE, MIN và MAX chỉ hữu ích khi phạm vi đại diện đúng cho nhóm cần phân tích. Nếu một ô bị bỏ sót, kết quả có thể không phản ánh đủ dữ liệu. Nếu phạm vi vô tình chứa tiêu đề hoặc một số không thuộc nhóm, kết quả cũng có thể sai mục tiêu. Hãy xác định kỳ thời gian và đơn vị trước khi tính.

> [!WARNING] Cẩn thận mẫu số
> Tỷ lệ tăng trưởng dùng doanh số năm trước làm mẫu số. Chia cho doanh số năm sau sẽ trả lời một câu hỏi khác và tạo ra tỷ lệ khác. Hãy kiểm tra mẫu số trước khi định dạng phần trăm.

> [!NOTE] Định dạng phần trăm
> Percent Style thay đổi cách hiển thị số. Ví dụ, giá trị tỷ lệ 0,2 được hiển thị thành 20%. Hãy tính đúng tỷ lệ trước, rồi mới chọn định dạng phần trăm; đừng nhân thêm 100 nếu nút định dạng sẽ tự hiển thị theo phần trăm.

IF kiểm tra một điều kiện duy nhất trong dạng cơ bản. Điều kiện `A1>10` phân biệt trường hợp lớn hơn 10 với trường hợp còn lại, bao gồm cả bằng 10. Vì vậy phần giá trị sai trong ví dụ là “Nhỏ hơn hoặc bằng 10”. Khi đặt văn bản làm kết quả, cần đặt trong dấu nháy kép. Hàm IF có thể tạo nhãn dễ đọc, nhưng nhãn dựa trên ngưỡng do người phân tích chọn; ngưỡng cần phù hợp với câu hỏi phân tích.

## 7. Ví dụ minh họa

Giả sử một cửa hàng ghi doanh số qua bốn năm. Các số dưới đây là ví dụ minh họa đơn giản, không phải số liệu của một báo cáo thực tế.

| Năm | Doanh số |
|---|---:|
| 2020 | 100 |
| 2021 | 120 |
| 2022 | 90 |
| 2023 | 135 |

Giả sử doanh số nằm ở cột N, với 2020 tại N2, 2021 tại N3, 2022 tại N4 và 2023 tại N5. Tính từng bước:

1. Ở ô O3 nhập `=N3-N2`. Kết quả là 20, tức doanh số 2021 cao hơn 2020 hai mươi đơn vị.
2. Ở ô P3 nhập `=O3/N2`. Kết quả là 0,2. Chọn Percent Style để hiển thị 20%.
3. Ở ô O4 nhập `=N4-N3`, hoặc kéo công thức O3 xuống. Kết quả là -30, tức doanh số giảm 30 đơn vị. Tỷ lệ ở P4 là `=O4/N3`, bằng -25% sau khi định dạng phần trăm.
4. Ở ô O5 nhập `=N5-N4`. Kết quả là 45. Tỷ lệ tăng trưởng là `=O5/N4`, bằng 50%.
5. Với phạm vi doanh số `N2:N5`, `=AVERAGE(N2:N5)` cho trung bình 111,25; `=MIN(N2:N5)` cho 90; `=MAX(N2:N5)` cho 135.
6. Giả sử muốn gắn nhãn “Đạt ngưỡng” nếu doanh số tại N5 lớn hơn 100, có thể nhập `=IF(N5>100, "Đạt ngưỡng", "Chưa đạt ngưỡng")`. Vì N5 là 135, kết quả là “Đạt ngưỡng”.

Lý do dùng riêng cột O và P là để phân biệt lượng tăng giảm với tỷ lệ tương đối. Nếu chỉ nhìn con số 45, ta biết doanh số tăng 45 đơn vị; tỷ lệ 50% cho biết mức tăng so với doanh số năm trước là một nửa.

## 8. Thực hành

Một nhóm theo dõi số đơn hàng theo quý như sau: quý 1 là 80, quý 2 là 100, quý 3 là 90 và quý 4 là 120. Giả sử các số nằm trong B2:B5 theo thứ tự quý. Hãy tự làm trước khi mở lời giải.

- [ ] Tính chênh lệch đơn hàng quý 2 so với quý 1.
- [ ] Tính tỷ lệ tăng trưởng quý 2 so với quý 1.
- [ ] Tính trung bình số đơn hàng của bốn quý.
- [ ] Tìm số đơn hàng thấp nhất và cao nhất.
- [ ] Viết IF để gắn nhãn “Trên 100” nếu số đơn hàng quý 4 lớn hơn 100, nếu không thì “Từ 100 trở xuống”.
- [ ] Nêu cách áp dụng công thức chênh lệch cho các quý tiếp theo bằng Fill Handle.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Quý 2 trừ quý 1 là `=B3-B2`, cho kết quả 20 đơn hàng. Tỷ lệ là `=(B3-B2)/B2`, bằng 25% sau khi chọn Percent Style. Trung bình là `=AVERAGE(B2:B5)`, kết quả 97,5. Giá trị thấp nhất là `=MIN(B2:B5)`, bằng 80; cao nhất là `=MAX(B2:B5)`, bằng 120. Công thức IF là `=IF(B5>100, "Trên 100", "Từ 100 trở xuống")`, cho kết quả “Trên 100”. Có thể nhập công thức chênh lệch ở ô dành cho quý 2 rồi kéo xuống để tính cho các quý tiếp theo; kiểm tra tham chiếu từng dòng sau khi kéo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chênh lệch với tỷ lệ tăng trưởng** — chênh lệch là phép trừ, có đơn vị của chỉ số; tỷ lệ là chênh lệch chia năm trước, thường được hiển thị bằng phần trăm.
- **Nhầm doanh số năm sau với mẫu số** — tỷ lệ tăng trưởng so với năm trước nên mẫu số là doanh số năm trước.
- **Nhầm Percent Style với phép tính** — định dạng phần trăm đổi cách hiển thị, không tự sửa công thức tính sai.
- **Nhầm MIN với MAX** — MIN trả giá trị thấp nhất, còn MAX trả giá trị cao nhất trong phạm vi.

## 10. Giải thích bằng lời của bạn

1. Vì sao công thức hữu ích hơn tính thủ công khi có nhiều dòng dữ liệu?
2. Fill Handle làm gì sau khi bạn đã nhập công thức đúng ở một ô?
3. Khác biệt giữa chênh lệch doanh số và tỷ lệ tăng trưởng là gì?
4. IF quyết định kết quả hiển thị dựa trên điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Một bảng tính cần tính doanh số năm sau trừ doanh số năm trước. Công thức nào phù hợp nếu năm trước ở N2 và năm sau ở N3?

A. `=N3-N2`  
B. `=N3/N2`  
C. `=AVERAGE(N2:N3)`  
D. `=N2-N3`  

**Đáp án:** A. **Giải thích:** Chênh lệch là năm sau trừ năm trước. B là phép chia, C tính trung bình, còn D đảo thứ tự trừ.

### Câu 2

Doanh số năm trước là 200, chênh lệch năm sau so với năm trước là 30. Tỷ lệ tăng trưởng là bao nhiêu?

A. 6%  
B. 15%  
C. 30%  
D. 170%  

**Đáp án:** B. **Giải thích:** Tỷ lệ là 30 chia 200, bằng 0,15 hay 15%. A là phép tính sai theo tỷ lệ, C nhầm chênh lệch với phần trăm, D cộng chênh lệch vào nền rồi chia không đúng định nghĩa.

### Câu 3

(Chọn nhiều) Muốn áp dụng công thức tính chênh lệch qua các hàng liên tiếp và kiểm tra kết quả, nên làm những việc nào?

A. Kéo Fill Handle từ ô có công thức đúng.  
B. Kiểm tra tham chiếu trong một số ô sau khi kéo.  
C. Đổi các giá trị số thành văn bản để công thức dễ đọc.  
D. Xác nhận dữ liệu được sắp theo đúng thứ tự năm.  

**Đáp án:** A, B, D. **Giải thích:** Fill Handle sao chép công thức; cần kiểm tra tham chiếu và thứ tự năm để so sánh đúng cặp. Chuyển dữ liệu số thành văn bản có thể làm phép tính không hoạt động như mong đợi.

### Câu 4

Hàm nào tìm giá trị lớn nhất trong phạm vi C2:C8?

A. `=MIN(C2:C8)`  
B. `=AVERAGE(C2:C8)`  
C. `=MAX(C2:C8)`  
D. `=IF(C2:C8)`  

**Đáp án:** C. **Giải thích:** MAX trả giá trị lớn nhất. MIN tìm giá trị nhỏ nhất, AVERAGE tính trung bình, còn công thức IF nêu ra không có đủ các đối số cần thiết.

### Câu 5

Trong công thức `=IF(A1>10, "Lớn hơn 10", "Nhỏ hơn hoặc bằng 10")`, kết quả nào xuất hiện khi A1 bằng 10?

A. “Lớn hơn 10”  
B. TRUE  
C. 10  
D. “Nhỏ hơn hoặc bằng 10”  

**Đáp án:** D. **Giải thích:** Điều kiện A1>10 là sai khi A1 bằng 10, nên IF trả về giá trị sai được khai báo: “Nhỏ hơn hoặc bằng 10”.

### Câu 6

Đúng hay sai: Percent Style tự tính tỷ lệ tăng trưởng chính xác ngay cả khi công thức dùng sai mẫu số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Percent Style chỉ thay đổi cách hiển thị số. Công thức và mẫu số phải đúng trước khi định dạng.

### Câu 7

Nêu cú pháp cơ bản của IF và giải thích ba phần trong công thức.

**Đáp án:** Cú pháp là `=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)`. Bảng tính kiểm tra điều kiện TRUE/FALSE, rồi trả về giá trị đúng nếu điều kiện đúng hoặc giá trị sai nếu điều kiện sai.

## 12. Tóm tắt kiến thức

- Công thức bắt đầu bằng dấu `=` và giúp tự động tính toán trên dữ liệu; Fill Handle sao chép công thức tới nhiều ô.
- Chênh lệch doanh số là năm sau trừ năm trước; tỷ lệ tăng trưởng là chênh lệch chia doanh số năm trước.
- AVERAGE tính trung bình; MIN tìm giá trị thấp nhất; MAX tìm giá trị cao nhất trong phạm vi.
- IF trả kết quả theo điều kiện TRUE/FALSE; điều kiện và hai kết quả phải được xác định rõ.
- Conditional formatting làm nổi bật dữ liệu theo điều kiện; Percent Style hiển thị tỷ lệ dưới dạng phần trăm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS](./02-ham-co-dieu-kien-countif-sumif-countifs-sumifs.md) để đếm và cộng dữ liệu dựa trên một hoặc nhiều điều kiện.
