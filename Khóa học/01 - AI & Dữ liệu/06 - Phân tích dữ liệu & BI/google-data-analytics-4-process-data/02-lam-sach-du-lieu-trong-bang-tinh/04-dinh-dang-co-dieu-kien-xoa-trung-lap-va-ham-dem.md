---
id: "gda-process--13"
title: "Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN"
description: "Sau bài này, bạn có thể dùng định dạng có điều kiện, loại bỏ trùng lặp và COUNTIF, LEN để phát hiện vấn đề dữ liệu trong bảng tính."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "lam-sach-du-lieu"]
objectives:
  - "Giải thích cách định dạng có điều kiện làm nổi bật dữ liệu cần kiểm tra."
  - "Mô tả cách loại bỏ các hàng trùng lặp và kiểm tra lựa chọn phạm vi."
  - "Vận dụng COUNTIF để đếm giá trị khớp điều kiện và LEN để kiểm tra độ dài chuỗi."
  - "Chuẩn hóa cách hiển thị ngày và phân biệt định dạng với thay đổi dữ liệu."
prerequisites:
  - "Những bước đầu tiên để có dữ liệu sạch"
assessment: true
---

# Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN
> [!SUMMARY] Tóm tắt nhanh
> Bài học giới thiệu cách làm nổi bật dữ liệu đáng kiểm tra, loại bỏ hàng trùng và dùng COUNTIF, LEN để kiểm tra dữ liệu. Các công cụ này giúp rà soát bảng lớn có hệ thống trước khi dùng dữ liệu cho phân tích.

## 1. Tổng quan
Trong bảng tính lớn, lỗi có thể bị che khuất giữa hàng nghìn ô. Định dạng có điều kiện giúp mắt nhanh chóng nhận ra giá trị lệch quy tắc; COUNTIF và LEN biến một số kiểm tra thành con số hoặc kết quả có thể rà soát. Tính năng loại bỏ trùng lặp có thể giảm các hàng lặp, nhưng cần xác định đúng cột và ý nghĩa của một bản ghi trước khi dùng. Bài này tiếp nối các bước làm sạch ban đầu trong bảng tính, đồng thời chuẩn bị cho việc xử lý văn bản ở bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích cách định dạng có điều kiện làm nổi bật dữ liệu cần kiểm tra.
- [ ] Mô tả cách loại bỏ các hàng trùng lặp và kiểm tra lựa chọn phạm vi.
- [ ] Vận dụng COUNTIF để đếm giá trị khớp điều kiện và LEN để kiểm tra độ dài chuỗi.
- [ ] Chuẩn hóa cách hiển thị ngày và phân biệt định dạng với thay đổi dữ liệu.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Những bước đầu tiên để có dữ liệu sạch](./03-buoc-dau-tien-de-co-du-lieu-sach.md). Hãy nhớ rằng làm sạch cần giữ dữ liệu chính xác và có thể giải thích các thay đổi. Mỗi hàng thường đại diện cho một quan sát hoặc giao dịch; hai hàng trông giống nhau chưa chắc là hai bản ghi thừa nếu chúng đại diện cho hai sự kiện riêng.

## 4. Thử đoán trước
1. Nếu mã thành viên phải có sáu ký tự, công cụ nào giúp tìm mã sai độ dài?
2. Nếu một tên xuất hiện nhiều lần, có nên xóa mọi hàng chứa tên đó không?
3. Định dạng ngày có tự sửa một giá trị ngày nhập sai không?

## 5. Kiến thức cốt lõi

### 5.1. Định dạng có điều kiện để phát hiện điểm cần xem
**Conditional formatting** (định dạng có điều kiện) là công cụ bảng tính thay đổi cách hiển thị ô khi giá trị đáp ứng một điều kiện cụ thể. Ví dụ, ô có thể được tô màu để báo hiệu giá trị ngoài quy tắc. Những gợi ý trực quan này hữu ích khi làm việc với bảng lớn: chúng làm nổi bật điểm dữ liệu cụ thể, giúp thông tin dễ hiểu và dễ phân tích hơn.

Trong làm sạch, điều kiện có thể biểu thị quy tắc hợp lệ. Ô không đáp ứng quy tắc được làm nổi bật để nhà phân tích kiểm tra. Màu sắc chỉ là tín hiệu; nó không tự xác định nguyên nhân hoặc sửa nội dung.

### 5.2. Loại bỏ hàng trùng lặp
Tính năng Remove duplicates / Loại bỏ dữ liệu trùng lặp nằm trong Data / Dữ liệu. Nếu bảng có tiêu đề, chọn Data has header row / Dữ liệu có hàng tiêu đề để tiêu đề không bị xem như dữ liệu. Có thể chọn All / Tất cả để kiểm tra toàn bộ bảng tính, rồi nhấn Remove duplicates / Loại bỏ dữ liệu trùng lặp để xóa ngay các hàng được nhận diện là trùng.

Trước khi xóa, hãy cân nhắc tiêu chí trùng: trùng toàn bộ hàng hay trùng theo một trường định danh? Một khách hàng có nhiều đơn hàng có thể xuất hiện nhiều lần một cách hợp lệ. Tính năng xóa làm thay đổi bảng, nên cần kiểm tra kết quả sau thao tác.

### 5.3. COUNTIF và LEN
**COUNTIF** đếm số ô trong một phạm vi có giá trị khớp với một điều kiện. Cú pháp cơ bản:

`=COUNTIF(range, "value")`

Thay `range` bằng phạm vi cần đếm và `value` bằng giá trị cần tìm. Hàm hữu ích để kiểm tra lỗi bằng cách đếm số lần một giá trị bất thường xuất hiện, hoặc đếm giá trị dưới hay trên ngưỡng. Với điều kiện ngưỡng, cách viết điều kiện phụ thuộc ứng dụng bảng tính; hãy dùng cú pháp đúng cho ứng dụng và kiểm tra kết quả.

**LEN** trả về số ký tự trong chuỗi văn bản. Cú pháp:

`=LEN(range)`

Dùng LEN để kiểm tra độ dài, chẳng hạn mã thành viên cần gồm sáu chữ số. Nếu kết quả không bằng sáu, ô đó cần xem xét. LEN đếm ký tự, không kiểm tra rằng tất cả ký tự đều là chữ số hay mã có đúng định dạng nghiệp vụ.

### 5.4. Định dạng số và ngày
Có thể chọn cột cần định dạng, vào Format / Định dạng, chọn Number / Số, rồi chọn kiểu mới như Date / Ngày. Thao tác này giúp dữ liệu ngày được hiển thị nhất quán. Định dạng giúp thống nhất cách nhìn và diễn giải giá trị; nó không bảo đảm rằng ngày nhập vào vốn đã đúng.

| Công cụ | Vai trò | Cần kiểm tra |
|---|---|---|
| Định dạng có điều kiện | Làm nổi bật ô thỏa điều kiện | Quy tắc có đúng và tín hiệu có được xử lý không |
| Remove duplicates | Xóa các hàng trùng được nhận diện | Tiêu chí trùng và bản ghi hợp lệ bị ảnh hưởng |
| COUNTIF | Đếm ô khớp một điều kiện | Phạm vi và điều kiện |
| LEN | Đếm ký tự trong chuỗi | Độ dài có phải quy tắc duy nhất cần kiểm tra không |
| Định dạng Date | Hiển thị ngày nhất quán | Giá trị ngày có hợp lệ không |

## 6. Giải thích chi tiết
Một quy trình rà soát hữu ích là xác định quy tắc, đánh dấu hoặc đếm các trường hợp vi phạm, xem xét từng trường hợp theo ngữ cảnh, rồi mới chỉnh sửa. Có thể dùng định dạng có điều kiện để nhìn nhanh điểm đáng ngờ, COUNTIF để lượng hóa số lần một giá trị xuất hiện, và LEN để tìm chuỗi không đúng độ dài. Các công cụ trả lời những câu hỏi khác nhau, nên phối hợp chúng thay vì coi một kết quả là bằng chứng đầy đủ.

> [!TIP] Kiểm tra phạm vi
> Trước khi dùng COUNTIF hoặc LEN, xác nhận phạm vi bao gồm đúng các hàng dữ liệu và không vô tình gồm tiêu đề hay hàng ghi chú.

> [!WARNING] Xóa có chủ đích
> Xóa hàng trùng lặp là thay đổi dữ liệu ngay lập tức. Nếu hai hàng cùng khách hàng nhưng khác đơn hàng, chúng có thể là hai sự kiện hợp lệ. Hãy xác định bản ghi nào được coi là trùng và kiểm tra kết quả sau thao tác.

> [!NOTE] Độ dài chưa đủ
> LEN chỉ cho biết số ký tự. Mã có sáu ký tự vẫn có thể chứa chữ cái, dấu cách hoặc ký tự sai quy tắc. Cần kiểm tra thêm nội dung theo yêu cầu của tập dữ liệu.

Việc chuẩn hóa hiển thị cũng cần cẩn trọng. Khi chọn kiểu Date, các giá trị ngày được hiển thị đồng nhất hơn, nhưng ngày sai do nhập nhầm không tự biến thành ngày đúng. Kiểm tra trực quan và kiểm tra quy tắc dữ liệu vẫn cần thiết.

## 7. Ví dụ minh họa
Giả sử bảng đăng ký có các cột `Mã thành viên`, `Ngày đăng ký` và `Khu vực`. Quy tắc quy định mã dài sáu ký tự; ngày cần đọc nhất quán; một hàng chỉ bị coi là trùng khi toàn bộ thông tin của hàng bị lặp.

1. Chọn cột ngày đăng ký. Vào Format / Định dạng, chọn Number / Số, rồi chọn Date / Ngày. Lý do: cách hiển thị ngày trở nên nhất quán để dễ rà soát.
2. Tạo một cột kiểm tra độ dài bên cạnh mã. Tại hàng đầu tiên của dữ liệu, nhập `=LEN(A2)` nếu mã ở A2, rồi sao chép công thức xuống. Những kết quả khác sáu được đưa vào danh sách cần xem. Lý do: LEN đếm ký tự trong mỗi mã.
3. Dùng định dạng có điều kiện làm nổi bật những ô mã có độ dài không đạt yêu cầu, theo quy tắc của ứng dụng. Lý do: màu giúp tìm nhanh điểm cần kiểm tra, còn kết quả LEN cung cấp phép đếm.
4. Với giá trị khu vực cần rà soát, nhập `=COUNTIF(C2:C100, "Miền Bắc")` nếu phạm vi khu vực là C2:C100. Kết quả cho biết số ô khớp giá trị đã nêu. Lý do: COUNTIF đếm số ô khớp điều kiện.
5. Chọn bảng, vào Data / Dữ liệu, chọn Remove duplicates / Loại bỏ dữ liệu trùng lặp. Bật Data has header row / Dữ liệu có hàng tiêu đề, chọn All / Tất cả để kiểm tra toàn bộ bảng, rồi thực hiện xóa. Sau đó xem lại số hàng và các hàng còn lại. Lý do: tiêu chí toàn hàng phù hợp với giả định rằng chỉ hàng lặp hoàn toàn mới là trùng.

Nếu mã sai độ dài, đừng tự đoán cách sửa. Hãy đối chiếu hồ sơ hoặc quy tắc nghiệp vụ, rồi ghi nhận quyết định phù hợp.

## 8. Thực hành
Bảng có dữ liệu từ hàng 2 đến 8. Mã thành viên nằm ở A, khu vực ở B. Mã hợp lệ dài sáu ký tự. Hãy viết công thức đếm mã `M10234`, đếm độ dài mã ở A2, và nêu các bước chuẩn hóa hiển thị ngày ở cột C. Trước khi xóa trùng, hãy nêu hai điều cần xác nhận.

- [ ] Viết COUNTIF cho phạm vi A2:A8 để đếm `M10234`.
- [ ] Viết LEN cho ô A2.
- [ ] Nêu đường dẫn menu định dạng ngày theo tên tiếng Anh và tiếng Việt.
- [ ] Nêu kiểm tra tiêu chí trùng và tiêu đề trước khi xóa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Công thức đếm: `=COUNTIF(A2:A8, "M10234")`.
- Độ dài mã: `=LEN(A2)`.
- Chọn cột C, vào Format / Định dạng, chọn Number / Số, rồi chọn Date / Ngày.
- Xác nhận tiêu chí nào xác định hàng trùng và có hàng tiêu đề để chọn Data has header row / Dữ liệu có hàng tiêu đề. Sau khi xóa, kiểm tra lại bảng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tín hiệu màu với sửa lỗi** — định dạng có điều kiện chỉ thay đổi cách hiển thị; người phân tích vẫn phải điều tra và quyết định.
- **Nhầm giá trị lặp với hàng trùng** — một khách hàng lặp tên có thể có nhiều giao dịch; hãy chọn đúng tiêu chí bản ghi.
- **Nhầm LEN với kiểm tra toàn bộ mã** — hàm đếm ký tự nhưng không xác nhận ký tự có hợp lệ hay không.
- **Nhầm định dạng ngày với xác minh ngày** — hiển thị đồng nhất không chứng minh ngày nhập là chính xác.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả định dạng có điều kiện hỗ trợ rà soát dữ liệu lớn như thế nào.
2. Hãy giải thích vì sao cần xác định tiêu chí trùng trước khi xóa hàng.
3. Hãy viết một tình huống COUNTIF giúp bạn kiểm tra dữ liệu.
4. Hãy nêu điều LEN xác nhận được và điều hàm này chưa xác nhận.

## 11. Câu hỏi ôn tập
### Câu 1
Một ô đổi màu khi giá trị đáp ứng quy tắc đã đặt. Công cụ nào đang được dùng?

A. LEN  
B. Remove duplicates  
C. Định dạng có điều kiện  
D. COUNTIF  

**Đáp án:** C. **Giải thích:** Định dạng có điều kiện thay đổi cách hiển thị ô theo quy tắc. LEN đếm ký tự, COUNTIF đếm ô khớp điều kiện, còn Remove duplicates loại bỏ hàng trùng.

### Câu 2
Cột A chứa mã thành viên. Công thức nào đếm số lần `M10234` xuất hiện trong A2:A20?

A. `=COUNTIF(A2:A20, "M10234")`  
B. `=LEN(A2:A20)`  
C. `=COUNTIF("M10234", A2:A20)`  
D. `=LEN("M10234")`  

**Đáp án:** A. **Giải thích:** COUNTIF nhận phạm vi cần đếm trước, rồi điều kiện cần khớp. LEN không đếm số lần xuất hiện.

### Câu 3
Cột ngày được đặt kiểu Date. Kết luận nào đúng?

A. Tất cả ngày đã được xác minh chính xác.  
B. Ngày hiển thị nhất quán hơn, nhưng vẫn cần kiểm tra tính đúng đắn.  
C. Các hàng trùng đã tự động bị xóa.  
D. Chuỗi ngày được xác nhận có đúng độ dài.  

**Đáp án:** B. **Giải thích:** Định dạng Date chuẩn hóa cách hiển thị, không tự xác minh dữ liệu ngày hay xóa hàng.

### Câu 4
Bạn muốn kiểm tra mã thành viên có đúng sáu ký tự. Cách nào phù hợp nhất?

A. Dùng COUNTIF để đếm ký tự trong từng mã.  
B. Đổi cột mã sang định dạng Date.  
C. Xóa mọi mã xuất hiện hơn một lần.  
D. Dùng LEN rồi rà soát các kết quả khác sáu.  

**Đáp án:** D. **Giải thích:** LEN trả về số ký tự, cho phép so với yêu cầu sáu. COUNTIF không đo độ dài; định dạng ngày và xóa lặp không giải quyết yêu cầu này.

### Câu 5
Chọn tất cả phát biểu đúng về LEN (chọn nhiều).

A. Hàm trả về số ký tự của chuỗi.  
B. Hàm tự sửa mã sai độ dài.  
C. Kết quả có thể giúp phát hiện mã không dài sáu ký tự.  
D. Hàm xác nhận mọi ký tự đều là chữ số.  

**Đáp án:** A, C. **Giải thích:** LEN đếm ký tự và có thể đối chiếu với độ dài yêu cầu. Hàm không tự sửa dữ liệu và không kiểm tra loại ký tự.

### Câu 6
Định dạng có điều kiện hữu ích để làm nổi bật dữ liệu không tuân theo điều kiện đã đặt. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy tắc định dạng giúp nhà phân tích nhận ra điểm cần xem. Nó không tự xác định cách sửa.

### Câu 7
Trong quy trình loại bỏ trùng lặp, vì sao cần xác nhận hàng tiêu đề và tiêu chí trùng trước khi thao tác?

**Đáp án:** Hàng tiêu đề cần được nhận diện để không bị xử lý như dữ liệu. Tiêu chí trùng giúp tránh xóa các bản ghi riêng biệt nhưng có một vài giá trị giống nhau.

## 12. Tóm tắt kiến thức
- Định dạng có điều kiện đổi cách hiển thị ô khi điều kiện đúng, giúp làm nổi bật điểm cần kiểm tra.
- Remove duplicates / Loại bỏ dữ liệu trùng lặp có thể xóa hàng; cần chọn đúng tiêu chí và nhận diện tiêu đề.
- COUNTIF đếm số ô trong phạm vi khớp một điều kiện.
- LEN trả về số ký tự, hữu ích để kiểm tra độ dài nhưng không xác minh nội dung từng ký tự.
- Format / Định dạng → Number / Số → Date / Ngày giúp hiển thị ngày nhất quán, không tự sửa ngày sai.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM](./05-ham-van-ban-split-left-right-mid-concatenate-trim.md) để tách, ghép và làm gọn dữ liệu văn bản sau khi đã phát hiện các điểm cần xử lý.
