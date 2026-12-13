---
id: "gda-analyze--19"
title: "VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu"
description: "Bạn sẽ giải thích cú pháp VLOOKUP, chuẩn bị dữ liệu nhất quán và dùng kết quả tra cứu để tính toán."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "vlookup", "lam-sach-du-lieu"]
objectives:
  - "Giải thích VLOOKUP và phân biệt khớp chính xác với khớp gần đúng."
  - "Nhận diện điều kiện về kiểu dữ liệu, khoảng trắng và giá trị trùng lặp trước khi tra cứu."
  - "Vận dụng VALUE và TRIM để chuẩn bị dữ liệu cho VLOOKUP."
  - "Viết công thức VLOOKUP có phạm vi cố định và dùng kết quả để tính lương."
prerequisites:
  - "Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng"
assessment: true
---

# VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu

> [!SUMMARY] Tóm tắt nhanh
> VLOOKUP tìm một giá trị trong cột đầu của một phạm vi rồi trả về thông tin ở cột khác trên cùng hàng. Kết quả đáng tin cậy đòi hỏi dữ liệu tra cứu có kiểu nhất quán, không có khoảng trắng thừa và được xử lý phù hợp nếu có khóa trùng.

## 1. Tổng quan

Khi cần bổ sung thông tin từ một bảng vào bảng khác, bạn có thể tra cứu một mã chung thay vì dò từng dòng bằng mắt. **VLOOKUP** là viết tắt của **Vertical Lookup** (tra cứu theo chiều dọc): hàm tìm trong một cột và lấy dữ liệu tương ứng từ một cột khác. Chẳng hạn, mã sản phẩm trong bảng giao dịch có thể được dùng để tìm tên sản phẩm trong bảng danh mục. Bài này nối tiếp phần tổng quan về tổng hợp dữ liệu, tập trung vào cách viết công thức và chuẩn bị dữ liệu để phép tra cứu có ý nghĩa.

## 2. Mục tiêu học tập

- [ ] Giải thích VLOOKUP và phân biệt khớp chính xác với khớp gần đúng.
- [ ] Nhận diện điều kiện về kiểu dữ liệu, khoảng trắng và giá trị trùng lặp trước khi tra cứu.
- [ ] Vận dụng VALUE và TRIM để chuẩn bị dữ liệu cho VLOOKUP.
- [ ] Viết công thức VLOOKUP có phạm vi cố định và dùng kết quả để tính lương.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mục đích của việc kết hợp dữ liệu: bổ sung trường từ một bảng vào bảng khác nhờ một giá trị chung. Xem lại [Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng](./01-tong-hop-du-lieu-la-gi.md).

Hai khái niệm cần nhớ: một **khóa** là giá trị dùng để nhận diện hoặc ghép bản ghi, ví dụ mã nhân viên; kiểu dữ liệu quyết định một giá trị được hiểu là số, văn bản hay ngày. Hai ô trông giống nhau vẫn có thể khác kiểu dữ liệu.

## 4. Thử đoán trước

1. Nếu mã cần tìm nằm trong cột B nhưng cột đầu của phạm vi là A, VLOOKUP có tìm trực tiếp trong B không?
2. Vì sao hai mã 103 có thể không khớp dù hiển thị giống nhau?
3. Khi sao chép công thức xuống nhiều dòng, phần nào cần được cố định?

## 5. Kiến thức cốt lõi

### 5.1. VLOOKUP làm gì?

VLOOKUP tìm giá trị trong cột đầu tiên của phạm vi đã chọn, rồi trả về giá trị từ một cột khác trên cùng hàng. Ví dụ, bạn có thể lấy mã sản phẩm từ bảng đơn hàng để tìm tên sản phẩm trong bảng danh mục. Tương tự, mã nhân viên có thể nối bảng chấm công với bảng mức lương theo giờ.

Đây là tra cứu theo chiều dọc vì hàm dò xuống các hàng trong cột đầu tiên. Cột chứa khóa phải nằm ở bên trái cột cần lấy trong phạm vi VLOOKUP.

### 5.2. Đọc cú pháp theo từng đối số

Cú pháp tổng quát:

`=VLOOKUP(giá_trị_cần_tìm, phạm_vi_tìm_kiếm, số_thứ_tự_cột_trả_về, FALSE/TRUE)`

| Đối số | Ý nghĩa | Ví dụ |
|---|---|---|
| Giá trị cần tìm | Khóa muốn dò, thường là ô trong bảng hiện tại | 103 |
| Phạm vi tìm kiếm | Các cột chứa khóa và dữ liệu cần trả về | A2:B26 |
| Số thứ tự cột trả về | Vị trí cột cần lấy, đếm từ trái sang phải trong phạm vi | 2 là cột thứ hai |
| FALSE hoặc TRUE | Chọn khớp chính xác hoặc khớp gần đúng | FALSE |

Số thứ tự cột được đếm bên trong phạm vi, không phải số thứ tự cột trên toàn trang tính. Với phạm vi A2:B26, cột A là 1 và cột B là 2.

### 5.3. Khớp chính xác và khớp gần đúng

| Tùy chọn | Cách đối chiếu | Điều kiện và trường hợp dùng |
|---|---|---|
| FALSE | Tìm khóa trùng khớp chính xác | Phù hợp với mã nhân viên, mã sản phẩm hoặc mã đơn hàng |
| TRUE | Tìm kết quả gần đúng | Cột đầu cần được sắp xếp tăng dần; thường dùng cho ngưỡng hoặc bậc |

Nếu bỏ qua đối số cuối, một số bảng tính mặc định dùng kiểu gần đúng. Vì vậy nên ghi rõ FALSE khi tra mã định danh cần khớp chính xác.

### 5.4. Chuẩn bị dữ liệu trước khi dò

- **VALUE** (chuyển văn bản số thành giá trị số) chuyển chuỗi như "125" thành số để tính toán.
- **TRIM** (loại khoảng trắng thừa) làm sạch khoảng trắng không cần thiết trong văn bản.
- Công cụ **Remove duplicates** (xóa bản ghi trùng lặp) loại các hàng lặp theo cột hoặc vùng dữ liệu được chọn.

Kiểu dữ liệu không nhất quán có thể khiến phép dò không nhận ra hai khóa tương đương. Khoảng trắng thừa cũng làm văn bản khác nhau, còn khóa lặp có thể khiến VLOOKUP chỉ trả về kết quả khớp đầu tiên. Hãy xác định ý nghĩa của các hàng lặp trước khi xóa: đôi khi chúng là lỗi, đôi khi là giao dịch hợp lệ.

### 5.5. Hình dung quy trình

```mermaid
flowchart LR
    A["Chọn khóa cần dò"] --> B["Kiểm tra kiểu và khoảng trắng"]
    B --> C["Chọn phạm vi có khóa ở cột đầu"]
    C --> D["Chọn số cột trả về"]
    D --> E["Chọn FALSE hoặc TRUE"]
    E --> F["Kiểm tra kết quả rồi tính tiếp"]
```

## 6. Giải thích chi tiết

VLOOKUP làm việc theo từng hàng: tìm khóa trong cột đầu của phạm vi, xác định hàng khớp, rồi lấy giá trị ở cột có số thứ tự đã chỉ định. Nếu cần lấy cột thứ hai của phạm vi, đối số thứ ba là 2. Nếu phạm vi bắt đầu ở cột D, cột D vẫn được tính là cột 1 trong công thức.

> [!TIP] Cố định phạm vi
> Khi kéo công thức xuống, tham chiếu tương đối như A2:B5 có thể dịch thành A3:B6. Dùng dấu đô la để khóa phạm vi, chẳng hạn 'employee rates'!$A$2:$B$5. Tham chiếu ô cần tìm thường vẫn thay đổi theo hàng.

Khớp chính xác thích hợp với khóa định danh. Khớp gần đúng hữu ích khi mỗi hàng đại diện một mốc hoặc ngưỡng, ví dụ một bảng bậc giá. Với TRUE, cột đầu phải được sắp xếp tăng dần để kết quả gần đúng có thể được xác định đúng. Nếu dữ liệu không thỏa điều kiện này, kết quả có thể sai mà không dễ nhận ra.

> [!WARNING] Khóa trùng lặp
> Nếu cột khóa có nhiều hàng cùng giá trị, VLOOKUP thường trả về kết quả khớp đầu tiên. Đừng xóa trùng lặp máy móc: kiểm tra xem đó là lỗi dữ liệu hay nhiều bản ghi hợp lệ cần được tổng hợp hoặc xử lý riêng.

Làm sạch trước khi dò giúp phân biệt lỗi công thức với vấn đề chất lượng dữ liệu. Một mã lưu dưới dạng số trong bảng này và văn bản trong bảng kia có thể không khớp. Dùng định dạng phù hợp hoặc chuyển đổi kiểu có chủ đích. Định dạng hiển thị ngày tháng không đồng nghĩa với việc giá trị bên dưới đã được chuyển thành ngày; cần kiểm tra kiểu dữ liệu thực tế.

Hàm VALUE phục vụ chuyển chuỗi biểu diễn số sang số. Trong ví dụ kiểm tra chất lượng, nếu các ô A2:A4 là chuỗi số, =SUM(A2:A4) có thể cho kết quả 0 vì các giá trị đó đang là văn bản. Chuyển từng ô bằng =VALUE(A2) vào cột B, sao chép xuống, rồi tính =SUM(B2:B4) sẽ cho tổng đúng nếu chuỗi đều chuyển đổi được. Kết quả cụ thể phụ thuộc dữ liệu thực tế; không thể suy ra tổng số nếu chưa biết các giá trị.

## 7. Ví dụ minh họa

Giả sử có hai trang tính. Trang employee rates chứa mã nhân viên ở cột A và mức lương theo giờ ở cột B, các hàng 2 đến 5. Bảng chấm công có mã nhân viên ở ô A2 và số giờ làm ở ô B2. Mục tiêu là lấy mức lương theo mã rồi tính lương.

1. Kiểm tra mã nhân viên ở hai bảng cùng kiểu và không có khoảng trắng thừa. Nếu mã là văn bản, giữ nhất quán dạng văn bản; nếu là số, bảo đảm cả hai bên đều là số.
2. Ở ô dùng để lấy mức lương, nhập công thức =VLOOKUP(A2, 'employee rates'!$A$2:$B$5, 2, FALSE). A2 là giá trị cần tìm. Phạm vi bắt đầu bằng cột mã ở A, rồi tới mức lương ở B. Số 2 chỉ cột mức lương; FALSE yêu cầu khớp chính xác.
3. Dấu đô la giữ phạm vi bảng mức lương cố định khi sao chép công thức xuống. Tham chiếu A2 không khóa nên sẽ đổi thành A3, A4 ở các dòng sau.
4. Nhân số giờ với mức lương được tìm thấy. Ví dụ, nếu công thức tra cứu nằm ở C2 thì công thức lương là =B2*C2. Kết quả là tiền lương tương ứng với số giờ của nhân viên đó.

Nếu mã nhân viên không tìm thấy, hãy kiểm tra chính tả, kiểu dữ liệu, khoảng trắng, phạm vi và việc mã có thật sự nằm ở cột đầu của phạm vi hay không. Chẩn đoán lỗi cụ thể được học tiếp trong bài Khắc phục sự cố và hạn chế của VLOOKUP.

## 8. Thực hành

Bảng danh mục có mã ở A2:A4 và tên mặt hàng ở B2:B4:

| Mã | Tên mặt hàng |
|---|---|
| 201 | Sổ |
| 202 | Bút |
| 203 | Thước |

Bảng bán hàng có mã ở D2:D4 lần lượt là 202, 201, 203; số lượng nằm ở E2:E4 lần lượt là 3, 2, 4. Tự điền tên mặt hàng ở F2:F4 bằng VLOOKUP và tính thành tiền tạm tính ở G2:G4 nếu đơn giá tương ứng của ba mặt hàng lần lượt là 10, 5, 8 đơn vị tiền. Ở bài tập này, có thể tự lập thêm cột đơn giá trong danh mục.

- [ ] Dùng FALSE để tra chính xác mã.
- [ ] Khóa vùng danh mục bằng dấu đô la khi sao chép công thức.
- [ ] Tính số lượng nhân với đơn giá phù hợp.
- [ ] Nếu một mã không khớp, kiểm tra kiểu và khoảng trắng trước khi sửa công thức.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bổ sung cột đơn giá C2:C4 với các giá trị 10, 5, 8 theo thứ tự mã 201, 202, 203. Trong F2 dùng =VLOOKUP(D2,$A$2:$C$4,2,FALSE) để lấy tên. Trong cột đơn giá phụ, chẳng hạn H2, dùng =VLOOKUP(D2,$A$2:$C$4,3,FALSE); ở G2 nhập =E2*H2. Sao chép các công thức xuống. Với mã 202, tên là Bút, số lượng 3, đơn giá 5 và thành tiền 15 đơn vị tiền.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số thứ tự cột với chữ cái cột** — số cột trả về được đếm từ đầu phạm vi; trong A:B, B là cột 2.
- **Nhầm FALSE với TRUE** — FALSE cần khớp chính xác; TRUE tìm gần đúng và yêu cầu cột đầu được sắp xếp tăng dần.
- **Nhầm văn bản số với số** — giá trị hiển thị giống nhau có thể khác kiểu; dùng định dạng hoặc VALUE phù hợp rồi kiểm tra lại.
- **Nhầm xóa trùng lặp với sửa mọi vấn đề về khóa** — VLOOKUP trả kết quả khớp đầu tiên; trước khi xóa, xác định hàng lặp có hợp lệ hay không.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích VLOOKUP tìm ở đâu và trả về dữ liệu nào.
2. Khi nào bạn chọn FALSE, khi nào có thể chọn TRUE?
3. Hãy mô tả cách VALUE và TRIM xử lý hai vấn đề dữ liệu khác nhau.
4. Vì sao cần cố định vùng tra cứu trước khi kéo công thức xuống?

## 11. Câu hỏi ôn tập

### Câu 1

VLOOKUP là viết tắt của cụm từ nào?

A. Vertical Lookup  
B. Value Location  
C. Variable Lookup  
D. Verified Link  

**Đáp án:** A. **Giải thích:** Vertical Lookup nghĩa là tra cứu theo chiều dọc. Các lựa chọn còn lại không phải tên đầy đủ của hàm.

### Câu 2

Trong =VLOOKUP(103,A2:B26,2,FALSE), số 2 có nghĩa là gì?

A. Tìm trong hàng thứ hai của trang tính  
B. Trả về giá trị từ cột thứ hai của phạm vi  
C. Bỏ qua hai hàng đầu  
D. Cho phép hai kết quả gần đúng  

**Đáp án:** B. **Giải thích:** Số thứ tự cột được đếm từ trái sang phải trong phạm vi A2:B26, vì vậy 2 chỉ cột B.

### Câu 3

Bạn đang dò mã đơn hàng và cần khóa phải khớp hoàn toàn. Nên chọn đối số cuối nào?

A. TRUE  
B. 2  
C. FALSE  
D. VALUE  

**Đáp án:** C. **Giải thích:** FALSE yêu cầu khớp chính xác. TRUE dùng khớp gần đúng; 2 là số cột trả về; VALUE dùng đổi văn bản số thành số.

### Câu 4

Bạn muốn tìm gần đúng theo các ngưỡng số trong cột đầu. Điều kiện nào phù hợp? (chọn nhiều)

A. Đối số cuối là TRUE  
B. Cột đầu của phạm vi được sắp xếp tăng dần  
C. Phạm vi bắt buộc chỉ có một cột  
D. Đối số cuối là FALSE  

**Đáp án:** A, B. **Giải thích:** TRUE chọn cách khớp gần đúng, và cột đầu cần được sắp xếp tăng dần. FALSE là khớp chính xác; VLOOKUP cần cột trả về nên phạm vi không nhất thiết chỉ có một cột.

### Câu 5

Trong thực hành, sau khi chuyển các chuỗi số ở A2:A4 bằng VALUE sang B2:B4, công thức nào tính tổng các số đã chuyển?

A. =SUM(A2:A4)  
B. =VALUE(B2:B4)  
C. =TRIM(B2:B4)  
D. =SUM(B2:B4)  

**Đáp án:** D. **Giải thích:** B2:B4 chứa các giá trị số đã chuyển đổi nên SUM trên cột B tính tổng. A vẫn cộng cột văn bản ban đầu; VALUE chuyển kiểu chứ không cộng; TRIM xử lý khoảng trắng.

### Câu 6

Đúng hay sai: TRIM được dùng để chuyển chuỗi văn bản biểu diễn số thành giá trị số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** VALUE chuyển chuỗi số thành số. TRIM loại khoảng trắng thừa trong văn bản.

### Câu 7

VLOOKUP có thể trả về giá trị nào khi cột khóa có nhiều hàng trùng nhau?

A. Luôn cộng giá trị ở mọi hàng trùng  
B. Tự chọn hàng trùng mới nhất  
C. Trả về kết quả khớp đầu tiên  
D. Xóa các hàng trùng khỏi bảng  

**Đáp án:** C. **Giải thích:** VLOOKUP trả về kết quả khớp đầu tiên. Hàm không tự cộng, chọn hàng mới nhất hay xóa dữ liệu trùng.

### Câu 8

Bạn sẽ dùng VLOOKUP như thế nào để nối bảng giờ làm với bảng mức lương, rồi tính tiền lương?

**Đáp án:** Dùng mã nhân viên làm giá trị cần tìm, chọn phạm vi có mã ở cột đầu và mức lương ở cột trả về, rồi dùng FALSE để khớp chính xác. Cố định phạm vi khi kéo công thức xuống; sau đó nhân số giờ với mức lương tìm được.

## 12. Tóm tắt kiến thức

- VLOOKUP (Vertical Lookup) dò giá trị trong cột đầu của phạm vi và trả về thông tin từ cột khác trên cùng hàng.
- Cú pháp có giá trị cần tìm, phạm vi, số thứ tự cột trả về và tùy chọn khớp; FALSE chính xác, TRUE gần đúng.
- Khớp gần đúng cần cột đầu được sắp xếp tăng dần; mã định danh thường nên dùng khớp chính xác.
- VALUE chuyển chuỗi số thành số; TRIM xóa khoảng trắng thừa; Remove duplicates xử lý hàng trùng sau khi xác định chúng có phải lỗi không.
- Cố định phạm vi bằng dấu đô la khi sao chép công thức, rồi có thể dùng giá trị tra được để tính lương.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Khắc phục sự cố và hạn chế của VLOOKUP](./03-khac-phuc-su-co-va-han-che-cua-vlookup.md) để biết cách kiểm tra lỗi khớp và hiểu rõ giới hạn của hàm.
