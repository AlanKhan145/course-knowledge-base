---
id: "gda-process--26"
title: "Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch"
description: "Người học chọn cách xử lý lỗi lặp lại, dùng Pivot Table và CASE phù hợp, rồi rà soát chất lượng dữ liệu theo danh sách kiểm tra và mục tiêu dự án."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "lam-sach-du-lieu"]
objectives:
  - "Giải thích khi nào nên dùng bảng tổng hợp để điều tra lỗi lặp lại."
  - "Vận dụng CASE để chuẩn hóa một giá trị có điều kiện trong SQL."
  - "Liệt kê và áp dụng 12 điểm kiểm tra khi làm sạch dữ liệu."
  - "Đối chiếu dữ liệu đã làm sạch với vấn đề kinh doanh và mục tiêu dự án."
prerequisites:
  - "Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường"
assessment: true
---

# Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch

> [!SUMMARY] Tóm tắt nhanh
> Khi một lỗi xuất hiện nhiều lần, sửa từng ô dễ chậm và dễ bỏ sót. Bài này trình bày cách dùng bảng tổng hợp và CASE để tìm, xử lý lỗi có quy tắc, sau đó rà soát kết quả theo mục tiêu dự án.

## 1. Tổng quan

Sau khi đối chiếu dữ liệu gốc và nhìn tổng thể dự án, bước tiếp theo là quyết định cách xử lý những lỗi lặp lại. Có lỗi xử lý được bằng thao tác thủ công hoặc công cụ tự động; có lỗi cần tóm tắt để nhận diện mẫu, hoặc áp dụng quy tắc có điều kiện. Bài này nối việc xác minh với bước lập tài liệu quy trình làm sạch dữ liệu. Kết quả chỉ có ích khi dữ liệu sạch vẫn phù hợp với vấn đề kinh doanh và mục tiêu ban đầu.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào nên dùng bảng tổng hợp để điều tra lỗi lặp lại.
- [ ] Vận dụng CASE để chuẩn hóa một giá trị có điều kiện trong SQL.
- [ ] Liệt kê và áp dụng 12 điểm kiểm tra khi làm sạch dữ liệu.
- [ ] Đối chiếu dữ liệu đã làm sạch với vấn đề kinh doanh và mục tiêu dự án.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường](./02-quy-trinh-xac-minh-doi-chieu-va-nhin-tong-the.md). Hai ý cần nhớ: xác minh là kiểm tra dữ liệu sau xử lý có chính xác, nhất quán không; và một giá trị bất thường cần được hiểu trong bối cảnh, không chỉ xóa đi vì trông lạ.

## 4. Thử đoán trước

1. Nếu cùng một lỗi chính tả xuất hiện ở nhiều dòng, vì sao sửa từng dòng có thể không phải cách tốt nhất?
2. Bảng tổng hợp giúp phát hiện kiểu lỗi nào?
3. Sau khi làm sạch, cần kiểm tra điều gì ngoài tính hợp lệ của từng cột?

## 5. Kiến thức cốt lõi

### 5.1. Chọn cách xử lý lỗi lặp lại

Khi một lỗi lặp lại không thể giải quyết an toàn bằng chỉnh sửa thủ công hay công cụ tự động thông thường, hãy tóm tắt dữ liệu để nhìn quy mô và mẫu lỗi. **Pivot Table** (bảng tổng hợp) là công cụ tóm tắt dữ liệu. Nó có thể sắp xếp, tái tổ chức, nhóm, đếm, tổng hợp hoặc tính trung bình dữ liệu từ cơ sở dữ liệu.

Bảng tổng hợp không tự xác nhận giá trị nào là đúng. Nó cho thấy mẫu cần điều tra, chẳng hạn một nhãn viết sai xuất hiện bao nhiêu lần, hoặc một nhóm có giá trị bất thường. Sau khi xác định quy tắc sửa, hãy cân nhắc cách áp dụng nhất quán và kiểm tra lại.

### 5.2. Dùng CASE trong SQL

**CASE statement** (câu lệnh CASE) lần lượt kiểm tra điều kiện và trả về giá trị khi điều kiện tương ứng được đáp ứng. Trong ví dụ dưới đây, tên `Tnoy` là cách viết sai của `Tony`; truy vấn trả tên đã làm sạch trong cột `cleaned_name`, đồng thời giữ các tên khác như cũ:

```sql
SELECT customer_id,
CASE
WHEN first_name = 'Tnoy' THEN 'Tony'
ELSE first_name
END AS cleaned_name
FROM customer_name;
```

Mỗi nhánh `WHEN` mô tả một điều kiện. `THEN` đưa ra giá trị thay thế nếu điều kiện đúng. `ELSE` xác định giá trị cho những hàng không khớp; `END` đóng biểu thức. Cột kết quả có bí danh `cleaned_name`. Câu lệnh này tạo kết quả biến đổi trong truy vấn; nó không tự ghi đè cột nguồn.

### 5.3. Danh sách kiểm tra chất lượng

Dùng danh sách dưới đây để rà soát có hệ thống. Một lỗi có thể liên quan đến nhiều mục, ví dụ khoảng trắng thừa khiến chuỗi không khớp khi nối hai bảng.

| Điểm kiểm tra | Câu hỏi cần đặt ra | Gợi ý xử lý hoặc kiểm tra |
|---|---|---|
| Nguồn lỗi | Đã dùng công cụ phù hợp để tìm lỗi chưa? | Chọn bộ lọc, quy tắc hoặc cách tóm tắt tương ứng với loại dữ liệu. |
| Dữ liệu NULL | Đã tìm giá trị NULL bằng bộ lọc chưa? | Kiểm tra ô trống/NULL và xem chúng có ý nghĩa nghiệp vụ không. |
| Lỗi chính tả | Đã kiểm tra các từ viết sai chưa? | Nhóm các giá trị văn bản để phát hiện biến thể. |
| Lỗi gõ số | Đã kiểm tra lại các số đã nhập chưa? | Soát giá trị ngoài phạm vi hoặc không hợp lý. |
| Khoảng trắng và ký tự thừa | Đã loại bỏ khoảng trắng và ký tự thừa chưa? | Dùng hàm `TRIM` khi phù hợp. |
| Dữ liệu trùng lặp | Đã loại bỏ bản sao chưa? | Dùng Remove Duplicates hoặc `DISTINCT` trong SQL sau khi xác định tiêu chí trùng. |
| Dữ liệu sai kiểu | Số, ngày tháng, chuỗi có đúng kiểu chưa? | Kiểm tra kiểu lưu trữ và khả năng chuyển đổi. |
| Chuỗi không nhất quán | Các chuỗi được ghi nhất quán chưa? | Chuẩn hóa cách viết, chữ hoa/thường hoặc nhãn theo quy tắc đã thống nhất. |
| Ngày tháng không nhất quán | Định dạng ngày tháng đã đồng nhất chưa? | Xác định cách diễn giải ngày trước khi chuyển định dạng. |
| Nhãn cột không rõ | Tên cột có rõ ràng, dễ hiểu không? | Đổi tên theo nội dung và đơn vị mà cột biểu diễn. |
| Dữ liệu bị cắt ngắn | Có dữ liệu thiếu hoặc bị cắt ngắn không? | Kiểm tra độ dài và đối chiếu nơi phát sinh dữ liệu. |
| Logic kinh doanh | Dữ liệu có hợp lý với lĩnh vực kinh doanh không? | Đối chiếu quy tắc nghiệp vụ, không chỉ kiểu dữ liệu. |

### 5.4. Kiểm tra lại mục tiêu dự án

Sau khi làm sạch, rà soát ba việc: xác nhận lại vấn đề kinh doanh; xác nhận mục tiêu dự án; kiểm tra xem dữ liệu hiện có có thể giải quyết vấn đề và đạt mục tiêu hay không. Đây là quy trình liên tục, không phải một dấu tích chỉ đánh một lần. Nếu dữ liệu sạch nhưng thiếu trường cần thiết, hoặc quy tắc xử lý đã loại mất thông tin quan trọng, dự án vẫn có thể không trả lời được câu hỏi ban đầu.

Luồng quyết định có thể hình dung như sau:

```mermaid
flowchart TD
A["Phát hiện lỗi lặp lại"] --> B["Tóm tắt bằng bảng tổng hợp"]
B --> C["Xác định quy tắc có căn cứ"]
C --> D["Áp dụng CASE hoặc công cụ phù hợp"]
D --> E["Rà soát danh sách kiểm tra"]
E --> F["Đối chiếu mục tiêu dự án"]
F --> G["Ghi nhận kết quả"]
```

## 6. Giải thích chi tiết

Bảng tổng hợp hữu ích khi danh sách thô quá dài để nhận ra mẫu bằng mắt. Nhóm theo một cột, rồi đếm hoặc tổng hợp một cột khác để thấy các biến thể, tần suất và nhóm bất thường. Với dữ liệu số, có thể tính tổng hoặc trung bình theo nhóm. Tuy nhiên, trung bình có thể che khuất điểm cực đoan; luôn xem phân bố và các hàng cụ thể trước khi kết luận.

CASE phù hợp với quy tắc rõ ràng, có thể diễn đạt thành điều kiện. Ví dụ, nếu đúng giá trị sai cụ thể `Tnoy` thì trả `Tony`; nếu không thì giữ nguyên. Quy tắc quá rộng có thể thay nhầm tên hợp lệ. Trước khi dùng, cần xác định cột, điều kiện khớp và phạm vi ảnh hưởng. Sau đó so sánh số hàng bị tác động và kiểm tra mẫu kết quả với dữ liệu gốc.

> [!TIP] Mẹo
> Dùng bảng tổng hợp để tìm mẫu; dùng CASE khi đã có quy tắc thay thế rõ. Hai bước có thể bổ trợ nhau: tóm tắt trước, rồi mới viết điều kiện xử lý.

> [!WARNING] Cảnh báo
> Không xóa trùng lặp chỉ vì hai hàng trông giống nhau. Hãy xác định khóa hoặc tiêu chí trùng phù hợp; hai giao dịch giống các trường hiển thị vẫn có thể là hai sự kiện riêng.

Danh sách 12 mục giúp tránh tập trung quá hẹp vào lỗi chính tả hay giá trị NULL. Một ngày tháng có thể hợp lệ về cú pháp nhưng bị hiểu sai do định dạng; tên cột mơ hồ có thể khiến phân tích viên chọn nhầm trường; dữ liệu bị cắt ngắn có thể trông như giá trị hợp lệ. Vì vậy, cần kết hợp kiểm tra kỹ thuật với logic nghiệp vụ.

Việc rà soát mục tiêu dự án cũng nên lặp lại sau thay đổi đáng kể. Nếu dự án nhằm trả lời câu hỏi về khách hàng nhưng quy trình làm sạch đã loại các bản ghi thiếu trường định danh theo cách làm lệch nhóm khách hàng, dữ liệu còn lại có thể không đại diện đúng vấn đề. Hãy xem lại câu hỏi kinh doanh, mục tiêu và khả năng của dữ liệu cùng lúc.

> [!NOTE] Ghi chú
> `DISTINCT` chỉ trả về các tổ hợp giá trị khác nhau trong kết quả truy vấn. Nó không thay thế việc xác định bản ghi nào là bản sao cần xóa khỏi bảng nguồn.

## 7. Ví dụ minh họa

Giả sử… bảng khách hàng có nhiều cách viết tên, trong đó `Tnoy` được xác nhận là lỗi đánh máy của `Tony`. Nhóm phân tích muốn chuẩn hóa tên để lập báo cáo, nhưng vẫn giữ nguyên bảng ban đầu để đối chiếu.

1. **Tìm mẫu:** tạo bảng tổng hợp theo `first_name`, đếm số bản ghi của mỗi giá trị. Lý do: việc này cho thấy `Tnoy` có xuất hiện và quy mô của biến thể, thay vì rà từng dòng.
2. **Xác nhận quy tắc:** kiểm tra dữ liệu gốc hoặc quy tắc nhập liệu để chắc chắn `Tnoy` ở trường hợp này phải là `Tony`. Không tự sửa các tên gần giống khác nếu chưa có bằng chứng.
3. **Tạo cột kết quả:** chạy CASE như ví dụ ở mục 5.2. Truy vấn giữ `customer_id`, tạo `cleaned_name`, thay đúng giá trị khớp và giữ nguyên các tên còn lại.
4. **Kiểm tra:** lọc kết quả theo `cleaned_name`, đối chiếu các hàng được đổi với dữ liệu gốc và kiểm tra các giá trị ngoài dự kiến. Đồng thời rà danh sách 12 mục, không chỉ lỗi chính tả.
5. **Đối chiếu mục tiêu:** xác nhận báo cáo cần dùng tên đã chuẩn hóa và dữ liệu vẫn đáp ứng vấn đề kinh doanh. Ghi lại quy tắc cùng kết quả để bước báo cáo sau có căn cứ.

## 8. Thực hành

Một bảng đăng ký có cột `first_name`, `customer_id`, `signup_date` và `region`. Bạn phát hiện một số biến thể viết tên; dữ liệu ngày tháng có thể được nhập theo định dạng khác nhau. Hãy viết kế hoạch xử lý, không cần tạo dữ liệu mới.

- [ ] Nêu cách dùng bảng tổng hợp để tìm các biến thể tên và đếm tần suất.
- [ ] Viết một CASE thay đúng giá trị sai đã được xác nhận, giữ các giá trị khác.
- [ ] Chọn ít nhất bốn mục trong danh sách kiểm tra có liên quan và giải thích cần rà soát gì.
- [ ] Nêu ba bước kiểm tra lại mục tiêu dự án sau làm sạch.
- [ ] Nêu một cách xác minh rằng các hàng bị thay đổi là đúng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể nhóm bảng tổng hợp theo `first_name` và đếm `customer_id` để xem từng cách viết xuất hiện bao nhiêu lần. Sau khi xác nhận một biến thể sai, dùng `CASE WHEN first_name = 'giá trị sai' THEN 'giá trị đúng' ELSE first_name END` trong một biểu thức truy vấn, đặt bí danh cho cột đã làm sạch. Rà soát lỗi chính tả, kiểu dữ liệu, định dạng ngày tháng và logic kinh doanh; có thể thêm NULL hoặc chuỗi không nhất quán nếu dữ liệu cho thấy liên quan. Cuối cùng xác nhận vấn đề kinh doanh, xác nhận mục tiêu dự án, rồi kiểm tra dữ liệu có thể giải quyết vấn đề và đạt mục tiêu không. Đối chiếu các hàng được thay đổi với bản gốc để bảo đảm điều kiện không khớp nhầm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bảng tổng hợp với công cụ tự sửa dữ liệu** — bảng tổng hợp giúp sắp xếp, nhóm và tóm tắt; người phân tích vẫn phải xác định và áp dụng cách sửa.
- **Nhầm CASE với lệnh ghi đè dữ liệu** — biểu thức CASE trong truy vấn tạo giá trị kết quả; ví dụ này không cập nhật bảng nguồn.
- **Nhầm bản ghi giống nhau với bản sao** — phải xác định tiêu chí trùng theo ngữ cảnh, không chỉ so vài ô nhìn thấy.
- **Nhầm hợp lệ về định dạng với hợp lý về nghiệp vụ** — ngày có thể đúng kiểu nhưng sai cách diễn giải; con số có thể là số nhưng không hợp lý trong lĩnh vực đó.

## 10. Giải thích bằng lời của bạn

1. Khi nào bảng tổng hợp giúp ích trong xử lý lỗi lặp lại?
2. CASE kiểm tra điều kiện và xử lý trường hợp không khớp như thế nào?
3. Hãy mô tả bốn mục trong danh sách kiểm tra mà bạn thấy dễ bỏ sót.
4. Vì sao phải quay lại xác nhận mục tiêu dự án sau khi làm sạch?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của Pivot Table trong xử lý dữ liệu là gì?

A. Tóm tắt, nhóm và tổng hợp dữ liệu  
B. Tự xác nhận mọi giá trị sai  
C. Ghi đè dữ liệu gốc theo quy tắc  
D. Thay thế toàn bộ bước xác minh  

**Đáp án:** A. **Giải thích:** Pivot Table có thể sắp xếp, tái tổ chức, nhóm, đếm, tổng hợp hoặc tính trung bình. Nó không tự quyết định giá trị đúng hay thay thế xác minh.

### Câu 2

Trong CASE, phần nào xác định giá trị trả về khi điều kiện `WHEN` đúng?

A. FROM  
B. THEN  
C. ELSE  
D. END  

**Đáp án:** B. **Giải thích:** `THEN` đưa ra giá trị cho điều kiện khớp. `FROM` chỉ bảng, `ELSE` là trường hợp không khớp, còn `END` đóng biểu thức.

### Câu 3

Điều nào mô tả đúng `ELSE first_name` trong câu CASE thay `Tnoy` thành `Tony`?

A. Xóa các tên không phải Tnoy  
B. Đổi tất cả tên thành Tony  
C. Giữ nguyên giá trị tên ở các hàng không khớp  
D. Tạo một hàng mới trong bảng  

**Đáp án:** C. **Giải thích:** `ELSE first_name` giữ nguyên tên ở các hàng không thỏa điều kiện. Nó không xóa hàng, đổi toàn bộ tên hay chèn bản ghi.

### Câu 4

Khi phát hiện nhiều biến thể của cùng một nhãn trong dữ liệu, bước nào phù hợp để nhìn số lượng từng biến thể?

A. Đổi tên tất cả cột  
B. Xóa ngay các hàng hiếm  
C. Chạy DISTINCT rồi coi mọi biến thể là bản sao  
D. Nhóm nhãn và đếm bằng bảng tổng hợp  

**Đáp án:** D. **Giải thích:** Nhóm và đếm cho thấy các biến thể cùng tần suất, hỗ trợ điều tra. Giá trị hiếm không mặc nhiên sai và `DISTINCT` không xác định bản ghi nào cần xóa.

### Câu 5

Khi rà soát dữ liệu ngày tháng, nên chọn những việc nào? (chọn nhiều)

A. Kiểm tra định dạng có nhất quán không  
B. Xóa tất cả ngày tháng khác nhau  
C. Kiểm tra dữ liệu có đúng kiểu ngày không  
D. Bỏ qua logic nghiệp vụ nếu ngày chuyển kiểu thành công  

**Đáp án:** A, C. **Giải thích:** Cần kiểm tra tính nhất quán định dạng và kiểu dữ liệu. Không xóa các ngày khác nhau; chuyển kiểu thành công cũng chưa chứng minh ngày hợp lý về nghiệp vụ.

### Câu 6

Một giá trị có thể đúng kiểu dữ liệu nhưng vẫn không hợp lý theo lĩnh vực kinh doanh. (Câu hỏi đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kiểu dữ liệu chỉ cho biết giá trị thuộc dạng nào. Cần kiểm tra thêm logic kinh doanh để đánh giá tính hợp lý theo bối cảnh.

### Câu 7

Sau khi làm sạch, cần rà soát lại những gì để biết dữ liệu còn phục vụ dự án?

A. Chỉ tên các cột  
B. Vấn đề kinh doanh, mục tiêu dự án và khả năng dữ liệu giải quyết vấn đề  
C. Chỉ các hàng bị thay đổi  
D. Chỉ xem truy vấn có chạy không  

**Đáp án:** B. **Giải thích:** Ba bước là xác nhận vấn đề kinh doanh, xác nhận mục tiêu dự án, rồi kiểm tra dữ liệu có thể giải quyết vấn đề và đạt mục tiêu không. Chỉ chạy truy vấn hay xem hàng đổi chưa đủ.

### Câu 8

Nêu ba bước rà soát mục tiêu dự án sau khi làm sạch dữ liệu.

**Đáp án:** Xác nhận vấn đề kinh doanh; xác nhận mục tiêu dự án; kiểm tra dữ liệu có thể giải quyết vấn đề và đạt mục tiêu hay không. **Giải thích:** Ba bước giúp bảo đảm việc làm sạch vẫn phục vụ câu hỏi cần trả lời.

## 12. Tóm tắt kiến thức

- Pivot Table tóm tắt, tái tổ chức, nhóm, đếm, tổng hợp hoặc tính trung bình dữ liệu, hỗ trợ nhìn ra lỗi lặp lại.
- CASE kiểm tra điều kiện và trả giá trị tương ứng; `ELSE` giúp giữ các giá trị không khớp trong ví dụ.
- Danh sách 12 mục bao quát từ nguồn lỗi, NULL, chính tả và kiểu dữ liệu đến nhãn cột, dữ liệu cắt ngắn và logic kinh doanh.
- Xác minh bản ghi bị tác động và không xem `DISTINCT` như phương pháp tự quyết định bản sao.
- Làm sạch là quy trình liên tục: luôn đối chiếu vấn đề kinh doanh, mục tiêu dự án và khả năng dữ liệu đáp ứng mục tiêu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Coursera — khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Báo cáo và lập tài liệu quy trình làm sạch dữ liệu](./04-bao-cao-va-lap-tai-lieu-quy-trinh-lam-sach.md) để trình bày rõ những gì đã sửa, cách xác minh và căn cứ cho kết quả.
