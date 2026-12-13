---
id: "gda-analyze--09"
title: "Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính"
description: "Bạn sẽ phân biệt định dạng hiển thị với chuyển đổi giá trị, đổi chuỗi ngày và số để tính toán đúng, định dạng phần trăm và nối cột an toàn."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "lam-sach-du-lieu"]
objectives:
  - "Giải thích sự khác nhau giữa định dạng hiển thị và chuyển đổi kiểu giá trị trong bảng tính."
  - "Vận dụng VALUE và thao tác định dạng để xử lý chuỗi số, ngày và phần trăm."
  - "So sánh cách nối cột bằng CONCATENATE và toán tử &; nhận biết khi nào cần tách dữ liệu."
  - "Kiểm tra kết quả chuyển đổi để tránh sai lệch khi tính toán hoặc báo cáo."
prerequisites:
  - "Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị"
assessment: true
---

# Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính

> [!SUMMARY] Tóm tắt nhanh
> Chuỗi trông giống ngày hoặc số có thể vẫn là văn bản, nên phép tính và sắp xếp sẽ sai. Bài này hướng dẫn nhận diện, chuyển đổi hoặc định dạng giá trị, rồi kết hợp cột mà vẫn giữ ý nghĩa dữ liệu.

## 1. Tổng quan

Trong bảng tính, dữ liệu có thể trông đúng mắt nhưng mang kiểu không phù hợp: ngày lưu thành chuỗi, số có dấu phân cách lưu thành văn bản, hoặc tỷ lệ hiển thị không như mong muốn. Khi kiểu dữ liệu sai, công thức có thể không tính được hoặc thứ tự sắp xếp trở nên khó hiểu. Excel và Google Sheets cung cấp cả thao tác định dạng lẫn công thức chuyển đổi, nhưng hai cách này không làm cùng một việc. Bài này tiếp nối nội dung về kiểu dữ liệu và khóa giá trị, tập trung vào ngày, số, phần trăm và nối cột.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa định dạng hiển thị và chuyển đổi kiểu giá trị trong bảng tính.
- [ ] Vận dụng VALUE và thao tác định dạng để xử lý chuỗi số, ngày và phần trăm.
- [ ] So sánh cách nối cột bằng CONCATENATE và toán tử &; nhận biết khi nào cần tách dữ liệu.
- [ ] Kiểm tra kết quả chuyển đổi để tránh sai lệch khi tính toán hoặc báo cáo.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị](./01-dinh-dang-dung-kieu-du-lieu-va-ham-convert.md). Hãy nhớ rằng kiểu dữ liệu quyết định phép tính có xử lý được giá trị hay không, còn định dạng quyết định cách giá trị được trình bày trên màn hình. Một chuỗi ký tự như `"125"` có thể nhìn như số nhưng chưa chắc được bảng tính hiểu là số.

## 4. Thử đoán trước

1. Nếu ô chứa `"125"` dưới dạng văn bản, việc chọn định dạng số có chắc làm ô đó dùng được trong phép cộng không?
2. Nếu ô chứa giá trị `0,25`, muốn hiển thị thành `25%`, nên nhân với 100 hay áp dụng định dạng phần trăm?
3. Khi nối tên và họ, vì sao cần chủ động chèn dấu cách?

## 5. Kiến thức cốt lõi

### 5.1. Định dạng và chuyển đổi là hai việc khác nhau

**Định dạng ô** (cell formatting) thay đổi cách bảng tính hiển thị một giá trị. Chẳng hạn, một số có thể được trình bày như ngày hoặc phần trăm. **Chuyển đổi kiểu dữ liệu** (type conversion) biến giá trị từ một kiểu sang kiểu khác, ví dụ văn bản số thành số có thể tính toán.

Có thể mở menu **Format (Định dạng)** và chọn tùy chọn số phù hợp để áp dụng kiểu hiển thị ngày, số hoặc phần trăm. Kết quả vẫn phụ thuộc vào cách dữ liệu được lưu và cách bảng tính nhận diện nó. Định dạng không phải lúc nào cũng biến chuỗi không hợp lệ thành giá trị hợp lệ.

| Nhu cầu | Cách thường dùng | Điều cần kiểm tra |
|---|---|---|
| Hiển thị số dưới dạng ngày | Định dạng ngày trong Format | Giá trị có được nhận diện là ngày hợp lệ không |
| Tính toán với chuỗi số | Chuyển đổi, chẳng hạn VALUE | Dấu thập phân, dấu phân cách và khoảng trắng |
| Hiển thị tỷ lệ | Định dạng phần trăm hoặc TO_PERCENT trong Sheets | Giá trị ban đầu là 0,25 hay 25 |
| Ghép thông tin từ nhiều ô | CONCATENATE hoặc toán tử `&` | Dấu cách, dấu phân cách và dữ liệu bị thiếu |

### 5.2. Chuyển chuỗi thành ngày

Trong Excel, có thể dùng công thức hoặc công cụ tích hợp để chuyển số hay chuỗi văn bản thành ngày hợp lệ; cũng có thể thử định dạng trực tiếp ô thành ngày mà không cần công thức phức tạp. Google Sheets cho phép chuyển chuỗi thành ngày rồi áp dụng các kiểu ngày có sẵn. Với cả hai ứng dụng, chuỗi phải có nội dung mà ứng dụng có thể diễn giải thành ngày.

Ví dụ minh họa: ô A2 chứa `2025-03-08` dưới dạng chuỗi. Nếu bảng tính nhận dạng được mẫu này, định dạng ngày có thể hiển thị nó theo kiểu ngày đã chọn. Nếu A2 vẫn là văn bản hoặc hiện lỗi, cần dùng phương thức chuyển đổi phù hợp và xác nhận thứ tự ngày-tháng-năm. `03/08/2025` có thể được hiểu khác nhau theo thiết lập vùng.

### 5.3. Chuyển chuỗi thành số bằng VALUE

**VALUE** là hàm chuyển văn bản biểu diễn một số thành giá trị số. Ví dụ, nếu A2 chứa chuỗi `"125"`, công thức `=VALUE(A2)` trả về số 125 để các phép tính như cộng hoặc trung bình sử dụng được. Trong Excel, hãy kiểm tra các ô trông như số nhưng thực ra là văn bản. Google Sheets cũng có thể dùng VALUE và các công thức phù hợp với cách dữ liệu được viết.

Hàm không thể đoán đúng mọi chuỗi. Ký hiệu tiền tệ, dấu phân cách hàng nghìn, dấu thập phân hoặc khoảng trắng thừa có thể khiến cách diễn giải phụ thuộc thiết lập vùng hoặc gây lỗi. Hãy kiểm tra một vài kết quả và đối chiếu với dữ liệu gốc trước khi áp dụng cho cả cột.

### 5.4. Hiển thị số dưới dạng phần trăm

Một tỷ lệ phần trăm biểu diễn một phần trên một trăm. Giá trị số `0,25` tương ứng với `25%`. Trong Excel, có thể định dạng số dưới dạng phần trăm qua Format và tùy chọn số. Google Sheets có thể dùng định dạng phần trăm hoặc hàm **TO_PERCENT** để chuyển số thành biểu diễn phần trăm.

Ví dụ minh họa: `=TO_PERCENT(0.25)` cho kết quả tỷ lệ `25%`. Không nhập 25 rồi định dạng phần trăm nếu ý định là 25%; định dạng phần trăm thường hiển thị số 25 thành 2500%. Cần phân biệt tỷ lệ dạng thập phân với con số phần trăm đã nhân 100.

### 5.5. Kết hợp hoặc tách cột

**CONCATENATE** kết hợp văn bản từ hai hay nhiều ô; toán tử `&` cũng nối các giá trị trong công thức. Ví dụ `=CONCATENATE(A2," ",B2)` hoặc `=A2&" "&B2` ghép tên ở A2 và họ ở B2 với một dấu cách. Dữ liệu gốc ở hai ô vẫn được giữ nguyên nếu công thức đặt ở cột mới.

Trong Google Sheets, có thể kết hợp hoặc tách dữ liệu bằng công thức và các công cụ dành cho văn bản. Nối cột hữu ích khi cần tạo nhãn hoặc trường hiển thị; tách cột hữu ích khi một ô đang chứa nhiều thành phần cần phân tích riêng. Luôn chọn dấu phân cách có chủ đích, như dấu cách hay dấu phẩy.

### 5.6. Luồng xử lý an toàn

```mermaid
flowchart TD
 A["Xác định mục đích sử dụng"] --> B["Kiểm tra kiểu giá trị hiện tại"]
 B --> C["Chọn định dạng hoặc chuyển đổi"]
 C --> D["Kiểm tra kết quả và phép tính"]
 D --> E["Giữ lại dữ liệu gốc khi cần"]
```

## 6. Giải thích chi tiết

Hãy bắt đầu bằng câu hỏi: cần thay đổi cách nhìn hay cần thay đổi giá trị để tính toán? Nếu chỉ cần trình bày một giá trị số đã hợp lệ theo kiểu ngày hoặc phần trăm, định dạng thường là lựa chọn đơn giản. Nếu giá trị bị lưu thành văn bản, cần chuyển đổi trước hoặc dùng công cụ nhận diện phù hợp. Thay đổi định dạng hiển thị không tự sửa nội dung sai như ngày không tồn tại hoặc chuỗi có ký tự lạ.

> [!TIP] Kiểm tra nhanh
> Thử cộng giá trị với một số, hoặc dùng phép tính đơn giản trên một ô mẫu. Nếu kết quả lỗi hoặc không như dự kiến, kiểm tra xem ô có phải văn bản, có khoảng trắng thừa hay dùng dấu thập phân khác thiết lập vùng không.

Với ngày tháng, định dạng vùng là yếu tố quan trọng. Cùng một chuỗi số có thể được hiểu theo thứ tự tháng/ngày hoặc ngày/tháng. Đừng chỉ nhìn hình thức sau khi chuyển đổi; hãy xác nhận ngày, tháng và năm có đúng với ý nghĩa ban đầu không. Với dữ liệu phục vụ báo cáo, nên thống nhất một cách biểu diễn trong cả cột.

Với phần trăm, xác định đơn vị trước khi định dạng. Tỷ lệ 0,25 là một phần tư; tỷ lệ này hiển thị thành 25%. Nếu dữ liệu đầu vào đã là 25 với ý nghĩa 25%, cần chuyển thành 0,25 trước khi áp dụng định dạng phần trăm. TO_PERCENT hữu ích trong Google Sheets khi muốn tạo biểu diễn tỷ lệ từ giá trị số.

> [!WARNING] Cẩn thận dữ liệu gốc
> Không ghi đè cột ban đầu ngay khi chuyển đổi hoặc ghép cột. Tạo cột kết quả, so sánh một số hàng với bản gốc rồi mới quyết định thay thế. Cách này giúp phát hiện lỗi vùng, mất dấu phân cách hoặc dữ liệu không chuyển đổi được.

Khi nối cột, công thức chỉ ghép nội dung theo thứ tự. Nó không tự biết cần thêm dấu cách, dấu phẩy hay bỏ qua ô trống. Nếu nối mã định danh, số 0 ở đầu mã có thể bị mất khi dữ liệu bị chuyển thành số. Giữ mã dưới dạng văn bản nếu các chữ số chỉ là thành phần nhận diện, không phải đại lượng cần tính.

## 7. Ví dụ minh họa

Giả sử một bảng ghi danh sách đăng ký có các cột: A là ngày đăng ký dạng chuỗi `2025-03-08`, B là số lượt `"125"`, C là tỷ lệ hoàn thành `0.25`, D là tên `Lan`, E là họ `Nguyen`. Mục tiêu là có ngày chuẩn để sắp xếp, số lượt để tính tổng, phần trăm dễ đọc và tên đầy đủ.

1. **Xử lý ngày:** thử định dạng ô A2 thành ngày qua Format. Nếu ứng dụng nhận chuỗi thành ngày, chọn kiểu hiển thị thống nhất. Xác nhận kết quả vẫn là ngày 8 tháng 3 năm 2025, không bị đảo tháng và ngày.
2. **Chuyển số lượt:** tại F2 nhập `=VALUE(B2)`. Kết quả là số 125. Dùng F2 trong tổng lượt thay cho chuỗi ở B2; giữ cột B làm dữ liệu đối chiếu.
3. **Hiển thị tỷ lệ:** áp dụng định dạng phần trăm cho C2, hoặc trong Google Sheets dùng `=TO_PERCENT(C2)` ở cột kết quả. Giá trị 0.25 hiển thị là 25%.
4. **Ghép tên:** tại G2 nhập `=D2&" "&E2`. Kết quả `Lan Nguyen` có dấu cách ở giữa. Có thể viết tương đương bằng `=CONCATENATE(D2," ",E2)`.
5. **Rà soát:** kiểm tra vài dòng, xác nhận công thức tính được với cột F và không mất dữ liệu ở các cột gốc. Sau đó mới sao chép công thức xuống các hàng còn lại.

## 8. Thực hành

Một bảng tính có A2=`"2025-11-06"` dưới dạng văn bản, B2=`"48"` dưới dạng văn bản, C2=`0.4`, D2=`Minh`, E2=`Tran`. Hãy tạo kết quả có ngày dễ đọc, số dùng được trong phép tính, tỷ lệ phần trăm và họ tên đầy đủ. Không xóa dữ liệu ban đầu.

- [ ] Thử định dạng A2 thành ngày và kiểm tra ngày-tháng-năm.
- [ ] Dùng VALUE để chuyển B2 thành số ở cột kết quả mới.
- [ ] Hiển thị C2 là phần trăm; có thể dùng TO_PERCENT trong Google Sheets.
- [ ] Nối D2 và E2 bằng dấu cách trong công thức mới.
- [ ] Giải thích vì sao giữ các cột gốc giúp rà soát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Với A2, áp dụng định dạng ngày phù hợp nếu chuỗi được nhận dạng; kiểm tra kết quả là ngày 6 tháng 11 năm 2025.
- Ở F2 nhập `=VALUE(B2)`, nhận số 48.
- Định dạng C2 là phần trăm để hiển thị 40%, hoặc dùng `=TO_PERCENT(C2)` trong Google Sheets.
- Ở G2 nhập `=D2&" "&E2`, kết quả là `Minh Tran`.
- Giữ A2:E2 để đối chiếu và phát hiện trường hợp chuyển đổi sai trước khi dùng hàng loạt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định dạng với chuyển đổi** — định dạng đổi cách hiển thị; VALUE hoặc phương thức chuyển đổi mới biến chuỗi số thành số.
- **Nhầm 0,25 với 25%** — 0,25 được định dạng thành 25%; số 25 được định dạng phần trăm sẽ thành 2500%.
- **Nhầm chuỗi ngày với ngày hợp lệ** — hình thức giống ngày chưa đảm bảo bảng tính hiểu đúng thứ tự tháng và ngày.
- **Nhầm nối cột với gộp mất dữ liệu gốc** — công thức ở cột mới giữ được các thành phần riêng; cần thêm dấu phân cách rõ ràng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích sự khác nhau giữa định dạng hiển thị và chuyển đổi kiểu giá trị bằng một ví dụ.
2. VALUE giúp gì khi một ô trông giống số nhưng không cộng được?
3. Vì sao 0,25 có thể đại diện cho 25%, còn 25 khi định dạng phần trăm lại cho kết quả khác?
4. Khi nối hai cột tên, cần cân nhắc điều gì về dấu phân cách và dữ liệu gốc?

## 11. Câu hỏi ôn tập

### Câu 1

Ô A2 chứa văn bản `"125"`. Mục đích là cộng giá trị này với các số khác. Cách nào phù hợp nhất?

A. Đổi màu nền của ô  
B. Dùng `=VALUE(A2)` trong cột kết quả  
C. Nối A2 với một dấu cách  
D. Định dạng thành phần trăm  

**Đáp án:** B. **Giải thích:** VALUE chuyển văn bản biểu diễn số thành số để tính toán. Đổi màu không đổi kiểu dữ liệu; nối thêm khoảng trắng không giúp tính toán; định dạng phần trăm không phù hợp.

### Câu 2

Trong Google Sheets, giá trị số nào thường được định dạng thành 25%?

A. 25  
B. 2.5  
C. 0.25  
D. 250  

**Đáp án:** C. **Giải thích:** 0,25 tương ứng một phần tư và hiển thị thành 25%. Các giá trị còn lại có tỷ lệ lớn hơn nhiều khi định dạng phần trăm.

### Câu 3

Bạn muốn ghép A2 và B2, có một dấu cách giữa hai phần. Công thức nào phù hợp?

A. `=A2&" "&B2`  
B. `=A2+B2`  
C. `=VALUE(A2,B2)`  
D. `=TO_PERCENT(A2&B2)`  

**Đáp án:** A. **Giải thích:** Toán tử & nối nội dung và chuỗi dấu cách tạo khoảng ngăn giữa hai ô. Cộng số học không ghép tên; VALUE không dùng để nối hai ô theo cách này; TO_PERCENT dành cho số.

### Câu 4

Bạn cần kết hợp hai cột mà không làm mất các giá trị gốc. Nên làm gì? (chọn nhiều)

A. Đặt công thức nối ở một cột kết quả mới  
B. Xóa một cột sau khi nối mà chưa kiểm tra  
C. Kiểm tra dấu cách hoặc dấu phân cách trong công thức  
D. Giữ lại cột gốc để đối chiếu  

**Đáp án:** A, C, D. **Giải thích:** Cột mới bảo toàn dữ liệu đầu vào, dấu phân cách giúp kết quả dễ đọc và cột gốc hỗ trợ rà soát. Xóa dữ liệu trước khi kiểm tra làm mất khả năng đối chiếu.

### Câu 5

Định dạng một ô văn bản trông giống ngày thành ngày luôn đảm bảo bảng tính đã nhận đúng ngày-tháng-năm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng có thể chỉ thay đổi cách trình bày hoặc không xử lý được chuỗi chưa nhận diện. Cần xác nhận giá trị và thứ tự ngày tháng.

### Câu 6

Trong Excel, bạn muốn hiển thị một giá trị số hợp lệ dưới dạng phần trăm. Hướng xử lý phù hợp là gì?

A. Dùng Format và chọn tùy chọn số phần trăm  
B. Nối thêm ký tự tên người  
C. Chuyển mọi số thành ngày  
D. Xóa phần thập phân trước khi kiểm tra ý nghĩa  

**Đáp án:** A. **Giải thích:** Định dạng phần trăm trình bày tỷ lệ theo cách dễ đọc. Các lựa chọn khác không giải quyết mục đích và có thể làm sai dữ liệu.

### Câu 7

Nêu hai khác biệt quan trọng giữa định dạng số và VALUE khi xử lý dữ liệu trong bảng tính.

**Đáp án:** Định dạng số chủ yếu thay đổi cách hiển thị một giá trị, còn VALUE chuyển văn bản biểu diễn số thành giá trị số. Vì vậy, nếu chuỗi số cần dùng trong phép tính, cần xác nhận nó đã được chuyển đổi và tính toán đúng.

## 12. Tóm tắt kiến thức

- Định dạng điều chỉnh cách hiển thị; chuyển đổi thay đổi kiểu giá trị để phép tính xử lý được.
- Format cung cấp tùy chọn số để trình bày ngày, số và phần trăm; chuỗi đầu vào vẫn cần được nhận diện đúng.
- VALUE chuyển văn bản số thành số, nhưng ký hiệu và thiết lập vùng có thể ảnh hưởng đến kết quả.
- 0,25 hiển thị thành 25%; trong Google Sheets, TO_PERCENT hỗ trợ chuyển số thành biểu diễn phần trăm.
- CONCATENATE và toán tử `&` nối ô; thêm dấu phân cách có chủ đích và giữ dữ liệu gốc để kiểm tra.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Xác thực dữ liệu và định dạng có điều kiện trong bảng tính](./03-xac-thuc-du-lieu-va-dinh-dang-co-dieu-kien.md) để đặt quy tắc kiểm tra đầu vào và làm nổi bật giá trị cần chú ý.
