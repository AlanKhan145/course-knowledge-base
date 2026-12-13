---
id: "gda-analyze--35"
title: "Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã"
description: "Phân biệt và áp dụng sáu cách kiểm tra để phát hiện dữ liệu không phù hợp, thiếu nhất quán hoặc không được kiểm tra đúng trong ứng dụng."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "xac-thuc-du-lieu", "sql"]
objectives:
  - "Giải thích mục đích và giới hạn của sáu kiểu kiểm tra xác thực dữ liệu."
  - "So sánh kiểm tra kiểu dữ liệu, phạm vi và ràng buộc bằng ví dụ điểm số."
  - "Phân loại lỗi dữ liệu theo tính nhất quán, cấu trúc hoặc mã xác thực."
  - "Vận dụng nhiều kiểm tra để đánh giá các giá trị thử trong một trường dữ liệu."
prerequisites:
  - "Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra"
assessment: true
---

# Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã

> [!SUMMARY] Tóm tắt nhanh
> Xác thực dữ liệu có nhiều lớp: một giá trị hợp kiểu vẫn có thể nằm ngoài phạm vi, vi phạm quy tắc hoặc mâu thuẫn với dữ liệu liên quan. Bài này giúp bạn chọn đúng loại kiểm tra và hiểu điều mỗi kiểm tra không thể bảo đảm.

## 1. Tổng quan

Sau khi xác định mục tiêu xác thực, bước tiếp theo là chọn cách kiểm tra phù hợp với lỗi cần phát hiện. Sáu loại kiểm tra thường xem xét kiểu dữ liệu, phạm vi, ràng buộc, tính nhất quán, cấu trúc và mã thực hiện kiểm tra. Chúng bổ sung cho nhau, vì một giá trị có thể vượt qua một lớp nhưng thất bại ở lớp khác. Bài này tiếp nối bài [Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra](./03-quy-trinh-xac-thuc-du-lieu.md), tập trung vào cách phân biệt sáu lớp đó.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và giới hạn của sáu kiểu kiểm tra xác thực dữ liệu.
- [ ] So sánh kiểm tra kiểu dữ liệu, phạm vi và ràng buộc bằng ví dụ điểm số.
- [ ] Phân loại lỗi dữ liệu theo tính nhất quán, cấu trúc hoặc mã xác thực.
- [ ] Vận dụng nhiều kiểm tra để đánh giá các giá trị thử trong một trường dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra](./03-quy-trinh-xac-thuc-du-lieu.md). Hai ý cần nhớ:

- **Xác thực dữ liệu** (data validation) là kiểm tra dữ liệu có tuân thủ những quy tắc đã xác định hay không.
- Một lần kiểm tra đạt không đồng nghĩa dữ liệu chính xác hoàn toàn; cần chọn quy tắc phù hợp với trường và bối cảnh.

## 4. Thử đoán trước

1. Điểm `13` có phải dữ liệu số không? Vì sao nó vẫn có thể bị từ chối?
2. Điểm `11.5` nằm trong khoảng 1–12. Kiểm tra nào phát hiện điểm này không hợp lệ?
3. Nếu ngày giao hàng sau ngày sản xuất, điều đó chứng minh ngày giao hàng chính xác chưa?

## 5. Kiến thức cốt lõi

### 5.1. Kiểm tra kiểu dữ liệu

**Data type validation** (xác thực kiểu dữ liệu) kiểm tra giá trị có đúng kiểu đã định cho trường hay không. Chẳng hạn, trường điểm số cần nhận giá trị số. Chuỗi chữ `"bảy"` không phải kiểu số nên cần bị phát hiện ở lớp này.

Giới hạn: kiểu số không bảo đảm giá trị được chấp nhận. `13` là số nhưng không phải điểm hợp lệ nếu thang điểm chỉ từ 1 đến 12. Khi đó cần kiểm tra phạm vi.

### 5.2. Kiểm tra phạm vi

**Data range validation** (xác thực phạm vi dữ liệu) xem giá trị có nằm trong khoảng được chấp nhận hay không. Với điểm trường theo ví dụ, khoảng hợp lệ là từ 1 đến 12.

Giới hạn: `11.5` nằm trong khoảng và là số, nhưng nếu điểm chỉ được ghi bằng số nguyên thì vẫn không hợp lệ. Cần thêm kiểm tra ràng buộc.

### 5.3. Kiểm tra ràng buộc

**Data constraint validation** (xác thực ràng buộc dữ liệu) kiểm tra các điều kiện cụ thể của trường, bao gồm loại dữ liệu và thuộc tính như số ký tự hoặc tính nguyên. Với điểm từ 1 đến 12, điều kiện có thể là “số nguyên”. `11.5` vi phạm điều kiện này.

Giới hạn: `13` là số nguyên, nên có thể vượt qua ràng buộc “phải là số nguyên”, nhưng vẫn nằm ngoài phạm vi. Do đó ràng buộc không thay thế kiểm tra phạm vi.

### 5.4. Kiểm tra tính nhất quán

**Data consistency validation** (xác thực tính nhất quán dữ liệu) xem một giá trị có hợp lý khi đối chiếu với dữ liệu liên quan hay không. Ví dụ, ngày giao hàng sản phẩm không thể sớm hơn ngày sản xuất.

Giới hạn: hợp lý về quan hệ không có nghĩa chính xác. Ngày giao hàng có thể muộn hơn ngày sản xuất nhưng vẫn sai so với sự kiện thực tế.

### 5.5. Kiểm tra cấu trúc

**Data structure validation** (xác thực cấu trúc dữ liệu) kiểm tra dữ liệu có theo cấu trúc đã định hay không. Ví dụ, trang web cần tuân theo cấu trúc quy định để hiển thị đúng.

Giới hạn: một trang có thể hiển thị đúng cấu trúc nhưng chứa nội dung sai. Kiểm tra cấu trúc không xác minh sự thật của nội dung.

### 5.6. Kiểm tra mã xác thực

**Code validation** (xác thực mã) xem mã ứng dụng có thực hiện hệ thống kiểm tra dữ liệu khi người dùng nhập hay không. Có thể rà soát xem ứng dụng có cho phép nhiều kiểu dữ liệu, bỏ kiểm tra phạm vi hoặc không xác định rõ điểm kết thúc của chuỗi văn bản hay không.

Giới hạn: mã xác thực có thể không bao quát mọi biến thể nhập liệu. Cần xem xét các cách nhập khác nhau và kiểm tra lại quy tắc, thay vì mặc định rằng có mã là đã chặn hết lỗi.

### 5.7. So sánh sáu kiểm tra

| Kiểm tra | Câu hỏi chính | Ví dụ phát hiện | Giới hạn cần nhớ |
|---|---|---|---|
| Kiểu dữ liệu | Giá trị có đúng kiểu không? | Chữ trong trường điểm số | Số `13` vẫn là số |
| Phạm vi | Giá trị có trong khoảng cho phép không? | Điểm ngoài 1–12 | `11.5` vẫn nằm trong khoảng |
| Ràng buộc | Giá trị có đáp ứng điều kiện cụ thể không? | Điểm phải là số nguyên | `13` vẫn là số nguyên |
| Nhất quán | Giá trị có hợp lý với dữ liệu liên quan không? | Giao hàng trước ngày sản xuất | Quan hệ hợp lý không bảo đảm đúng thực tế |
| Cấu trúc | Dữ liệu có theo cấu trúc định trước không? | Trang web theo cấu trúc hiển thị | Nội dung bên trong vẫn có thể sai |
| Mã | Ứng dụng có thực hiện các kiểm tra dự kiến không? | Mã bỏ qua kiểm tra phạm vi | Có thể còn biến thể nhập chưa được bao quát |

### 5.8. Thử các giá trị điểm

Bảng sau giả định trường điểm là số nguyên từ 1 đến 12. “Đạt” chỉ nói giá trị qua lớp kiểm tra tương ứng, không khẳng định nó chính xác với hồ sơ thực tế.

| Giá trị thử | Kiểu dữ liệu là số? | Trong phạm vi 1–12? | Ràng buộc số nguyên? | Kết luận từ ba kiểm tra |
|---|---|---|---|---|
| `7` | Đạt | Đạt | Đạt | Hợp lệ theo ba quy tắc |
| `11.5` | Đạt | Đạt | Không đạt | Bị loại vì không phải số nguyên |
| `13` | Đạt | Không đạt | Đạt | Bị loại vì ngoài phạm vi |
| `"bảy"` | Không đạt | Không áp dụng như số | Không đạt | Bị loại vì sai kiểu; không thể coi là điểm số |

## 6. Giải thích chi tiết

Ba kiểm tra đầu xử lý các khía cạnh khác nhau của một trường. Kiểu dữ liệu hỏi giá trị thuộc dạng nào; phạm vi hỏi giá trị có nằm giữa giới hạn hay không; ràng buộc hỏi giá trị có thỏa điều kiện cụ thể hay không. Với điểm 1–12 là số nguyên, một quy tắc đầy đủ cần cả ba: kiểu số, khoảng từ 1 đến 12, và không có phần thập phân.

Thứ tự triển khai có thể giúp phát hiện lỗi sớm: kiểm tra kiểu trước khi so sánh số, rồi kiểm tra phạm vi và các ràng buộc. Tuy nhiên, một giá trị có thể cần nhiều lớp cùng lúc. Đừng gộp “đúng kiểu” với “hợp lệ”.

> [!TIP] Chọn quy tắc
> Hãy diễn đạt quy tắc như câu hỏi có thể trả lời rõ: “là số?”, “từ 1 đến 12?”, “là số nguyên?”. Nếu cần thêm diễn giải để biết đúng hay sai, quy tắc có thể chưa đủ cụ thể.

Tính nhất quán cần so sánh giữa nhiều trường hoặc bản ghi. Ví dụ ngày giao hàng và ngày sản xuất có quan hệ thời gian. Nhưng dữ liệu có thể thỏa quan hệ đó mà vẫn sai, nên khi cần độ chính xác thực tế, hãy đối chiếu với hồ sơ đáng tin cậy.

Cấu trúc và mã cũng là hai góc nhìn riêng. Cấu trúc xét hình thức tổ chức của dữ liệu; mã xét ứng dụng có kiểm tra theo quy định hay không. Một ứng dụng có thể chạy đúng và dữ liệu trình bày đúng cấu trúc mà giá trị vẫn sai.

> [!WARNING] Đừng suy diễn
> Kết quả “đạt kiểm tra” chỉ áp dụng cho quy tắc đã chạy. Đạt kiểu dữ liệu không chứng minh đúng phạm vi; đạt cấu trúc không chứng minh nội dung đúng; đạt tính nhất quán không chứng minh dữ liệu phản ánh thực tế.

## 7. Ví dụ minh họa

Giả sử một trường nhập điểm chỉ chấp nhận số nguyên từ 1 đến 12. Ta kiểm tra lần lượt `7`, `11.5`, `13` và `"bảy"`:

1. Với `7`, giá trị là số, nằm trong khoảng và là số nguyên. Nó qua ba kiểm tra trường.
2. Với `11.5`, giá trị là số và nằm trong khoảng. Nhưng nó có phần thập phân, nên không đạt ràng buộc số nguyên.
3. Với `13`, giá trị là số nguyên, nên qua kiểm tra kiểu và ràng buộc. Nó không đạt phạm vi 1–12, vì vậy phải bị từ chối.
4. Với `"bảy"`, nội dung là chữ chứ không phải số. Kiểm tra kiểu loại giá trị này trước khi dùng như điểm số.

Lý do cần các lớp riêng là mỗi lớp bắt một lỗi khác nhau. Nếu chỉ kiểm tra số, `13` và `11.5` vẫn lọt qua; nếu chỉ kiểm tra phạm vi, `11.5` cũng lọt qua.

## 8. Thực hành

Một biểu mẫu nhận số lượng sản phẩm. Quy tắc là số nguyên từ 1 đến 50. Hãy đánh giá `4`, `4.5`, `51`, và `"bốn"` theo kiểu dữ liệu, phạm vi và ràng buộc số nguyên. Sau đó nêu một ví dụ về lỗi nhất quán có thể xảy ra giữa số lượng đặt và số lượng giao.

- [ ] Xác định kiểu của từng giá trị.
- [ ] Kiểm tra phạm vi 1–50.
- [ ] Kiểm tra điều kiện số nguyên.
- [ ] Nêu rõ lớp kiểm tra nào phát hiện từng lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`4` đạt cả ba kiểm tra. `4.5` là số và nằm trong phạm vi nhưng không phải số nguyên. `51` là số nguyên nhưng vượt phạm vi. `"bốn"` không phải số; không thể dùng như số lượng. Ví dụ lỗi nhất quán: số lượng giao lớn hơn số lượng đặt, nếu quy trình không cho phép giao vượt số lượng đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểu dữ liệu với phạm vi** — kiểu số chỉ nói giá trị là số; `13` vẫn cần bị phạm vi 1–12 loại.
- **Nhầm phạm vi với ràng buộc** — `11.5` ở trong khoảng nhưng sai điều kiện số nguyên.
- **Nhầm tính nhất quán với tính chính xác** — giao hàng sau sản xuất hợp lý về thời gian nhưng vẫn có thể là ngày ghi sai.
- **Nhầm cấu trúc đúng với nội dung đúng** — trang hiển thị theo cấu trúc chuẩn vẫn có thể chứa thông tin sai.

## 10. Giải thích bằng lời của bạn

1. Kiểm tra kiểu dữ liệu trả lời câu hỏi gì? Nêu một ví dụ.
2. Vì sao cần cả phạm vi lẫn ràng buộc cho trường điểm?
3. Hãy giải thích bằng ví dụ vì sao tính nhất quán chưa chứng minh dữ liệu chính xác.
4. Mã xác thực có thể bỏ sót lỗi theo cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trường điểm quy định kiểu số. Giá trị `13` cho biết điều gì?

A. Đạt kiểu số nhưng vẫn có thể ngoài phạm vi  
B. Sai kiểu vì lớn hơn 12  
C. Đạt mọi kiểm tra nếu là số nguyên  
D. Chỉ cần kiểm tra cấu trúc  

**Đáp án:** A. **Giải thích:** `13` là số nên đạt kiểm tra kiểu, nhưng ngoài khoảng 1–12. B nhầm kiểu với phạm vi; C bỏ qua phạm vi; D không liên quan.

### Câu 2

Điểm `11.5` nằm trong khoảng 1–12 nhưng điểm phải là số nguyên. Kiểm tra nào phát hiện lỗi?

A. Cấu trúc  
B. Ràng buộc  
C. Tính nhất quán  
D. Mã ứng dụng  

**Đáp án:** B. **Giải thích:** Điều kiện số nguyên là ràng buộc. Câu hỏi không nói về dữ liệu liên quan, cấu trúc hay việc mã có thực thi quy tắc hay không.

### Câu 3

Ngày giao hàng sớm hơn ngày sản xuất. Kiểm tra nào phù hợp nhất?

A. Kiểu dữ liệu  
B. Cấu trúc  
C. Tính nhất quán  
D. Ràng buộc số ký tự  

**Đáp án:** C. **Giải thích:** Cần đối chiếu hai trường có quan hệ thời gian. Các lựa chọn còn lại không kiểm tra quan hệ này.

### Câu 4

Trang web có bố cục đúng quy định nhưng thông tin hiển thị sai. (Chọn nhiều) Những nhận định nào đúng?

A. Kiểm tra cấu trúc có thể đạt  
B. Nội dung sai được chứng minh là chính xác  
C. Cần kiểm tra độ đúng của nội dung riêng  
D. Cấu trúc đúng bảo đảm mọi dữ liệu đúng  

**Đáp án:** A, C. **Giải thích:** Cấu trúc đúng không chứng minh nội dung đúng, nên A và C đúng. B và D suy diễn quá mức từ hình thức.

### Câu 5

Mã ứng dụng có kiểm tra kiểu nhưng không giới hạn điểm ở 1–12. Nhận định nào đúng?

A. Mã đã bảo đảm điểm hợp lệ  
B. Kiểm tra phạm vi vẫn còn thiếu  
C. Cần kiểm tra cấu trúc trang web  
D. Kiểm tra kiểu không có ích  

**Đáp án:** B. **Giải thích:** Mã chưa thực hiện quy tắc phạm vi. Kiểm tra kiểu vẫn hữu ích để loại giá trị sai kiểu; A và C không theo tình huống, D phủ nhận sai vai trò của kiểu.

### Câu 6

Đúng hay sai: Nếu ngày giao hàng sau ngày sản xuất thì ngày giao hàng chắc chắn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quan hệ đó chỉ cho thấy dữ liệu hợp lý về mặt thời gian. Ngày giao vẫn có thể sai so với thực tế.

### Câu 7

Giá trị `13` là số nguyên nhưng điểm chỉ được phép từ 1 đến 12. Vì sao kiểm tra ràng buộc số nguyên chưa đủ?

**Đáp án:** Ràng buộc số nguyên chỉ xác nhận không có phần thập phân. `13` vẫn là số nguyên, nên cần kiểm tra phạm vi để loại giá trị ngoài 1–12.

## 12. Tóm tắt kiến thức

- Kiểm tra kiểu xác nhận dạng dữ liệu; nó không xác nhận giá trị thuộc phạm vi cho phép.
- Kiểm tra phạm vi xác nhận giới hạn; kiểm tra ràng buộc xác nhận điều kiện như số nguyên.
- Kiểm tra nhất quán đối chiếu quan hệ giữa dữ liệu nhưng không bảo đảm đúng thực tế.
- Cấu trúc đúng không bảo đảm nội dung đúng.
- Kiểm tra mã xem ứng dụng có thực hiện các quy tắc hay không; vẫn có thể bỏ sót biến thể nhập.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ](./05-bang-tam-thoi-la-gi.md) để tìm hiểu cách lưu tạm kết quả truy vấn phục vụ phân tích.
