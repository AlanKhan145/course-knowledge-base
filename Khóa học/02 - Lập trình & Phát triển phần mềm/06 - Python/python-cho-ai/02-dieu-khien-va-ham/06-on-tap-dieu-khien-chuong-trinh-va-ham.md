---
id: "pyai--12"
title: "Ôn tập: Điều khiển chương trình và hàm"
description: "Hệ thống hóa điều kiện, vòng lặp, iterator và hàm để viết chương trình Python rõ ràng, có thể kiểm tra cho các bài toán dữ liệu."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "dieu-khien", "ham"]
objectives:
  - "Giải thích cách điều kiện và vòng lặp điều khiển luồng chương trình."
  - "Phân biệt iterable, iterator, hàm thường và lambda."
  - "Vận dụng hàm cùng điều kiện để phân tích tình huống bán hàng đơn giản."
  - "Nhận diện lỗi phạm vi biến và chọn cách kiểm tra kết quả phù hợp."
prerequisites:
  - "Kiểm thử, gỡ lỗi và tổ chức bài tập"
assessment: true
---

# Ôn tập: Điều khiển chương trình và hàm

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các công cụ giúp chương trình lựa chọn nhánh, lặp qua dữ liệu và đóng gói thao tác thành hàm. Nắm được chúng giúp bạn xử lý dữ liệu nhất quán trước khi chuyển sang tổ chức chương trình bằng lớp và đối tượng.

## 1. Tổng quan

Trong module này, bạn đã dùng câu lệnh điều kiện để chọn cách xử lý theo dữ liệu; dùng vòng lặp để thực hiện công việc lặp lại; tìm hiểu iterable, iterator và generator; xử lý tệp, ngoại lệ; rồi kiểm thử, gỡ lỗi và tổ chức bài tập. Hàm giúp đặt tên cho một nhiệm vụ, nhận dữ liệu đầu vào và trả kết quả để có thể dùng lại.

Các ý này nối với nhau trong chương trình thực tế. Chẳng hạn, một chương trình bán hàng có thể đọc từng giao dịch, dùng điều kiện để xác định nhóm sản phẩm, rồi gọi hàm tính thông tin cần báo cáo. Với bài toán BigMart, mục tiêu được nêu là dự đoán doanh số của từng sản phẩm tại một cửa hàng, từ dữ liệu bán hàng năm 2013 gồm 1559 sản phẩm tại 10 cửa hàng ở các thành phố khác nhau. Những con số này là thông tin của bài toán trong tài liệu khóa học; ở đây ta chỉ ôn cách tổ chức logic Python, chưa xây mô hình dự đoán.

Bài ôn tập giúp bạn kiểm tra khả năng chọn đúng cấu trúc cho từng nhiệm vụ và diễn giải được vì sao lựa chọn đó hợp lý. Đây là nền để học lớp, đối tượng, thuộc tính, phương thức và khởi tạo ở module tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của điều kiện, vòng lặp và hàm trong luồng xử lý.
- [ ] So sánh iterable với iterator và hàm lambda với hàm được khai báo bằng `def`.
- [ ] Vận dụng hàm và điều kiện để mô tả một quy tắc bán hàng hoặc phân nhóm khách hàng.
- [ ] Phân tích phạm vi biến và lựa chọn kiểm thử phù hợp cho một hàm.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo](./01-cau-lenh-dieu-kien-vong-lap-va-bai-toan-goi-y-ban.md) và [Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng](./02-khai-bao-ham-tham-so-pham-vi-bien-lambda-va-phan.md). Có thể ôn thêm [Comprehension, iterator và generator](./03-comprehension-iterator-va-generator.md), [Xử lý tệp và ngoại lệ](./04-xu-ly-tep-va-ngoai-le.md), và [Kiểm thử, gỡ lỗi và tổ chức bài tập](./05-kiem-thu-go-loi-va-to-chuc-bai-tap.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Dữ liệu đầu vào"] --> B["Điều kiện"]
    A --> C["Vòng lặp"]
    C --> D["Iterable và iterator"]
    B --> E["Hàm"]
    D --> E
    E --> F["Tệp và ngoại lệ"]
    F --> G["Kiểm thử và gỡ lỗi"]
    G --> H["Bài toán bán hàng"]
```

Dữ liệu đầu vào có thể là giá trị đơn hoặc một tập hợp cần duyệt. Điều kiện chọn nhánh xử lý, còn vòng lặp áp dụng thao tác cho nhiều phần tử. Hàm gom logic thành đơn vị có tên; iterator cung cấp lần lượt các phần tử khi duyệt. Tệp và ngoại lệ hỗ trợ xử lý dữ liệu bền vững hơn, còn kiểm thử giúp phát hiện khi kết quả lệch khỏi mong đợi. Các công cụ này có thể phối hợp trong bài toán bán hàng mà không thay thế lẫn nhau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **conditional statement** (câu lệnh điều kiện) | Chọn nhánh thực thi dựa trên điều kiện đúng hoặc sai, thường viết bằng `if`, `elif`, `else`. | Phân biệt số lượng đơn bằng 0 hay lớn hơn 0. |
| **loop statement** (câu lệnh vòng lặp) | Lặp lại một khối lệnh theo iterable hoặc trong khi điều kiện còn đúng. | Duyệt danh sách giao dịch bằng `for`. |
| **iterable** (đối tượng có thể lặp) | Đối tượng có thể cung cấp các phần tử để duyệt, như danh sách hoặc chuỗi. | `for item in products`. |
| **iterator** (bộ lặp) | Đối tượng lần lượt cung cấp phần tử qua `next()` cho đến khi hết. | `it = iter(products)`. |
| **function** (hàm) | Khối lệnh có tên, có thể nhận tham số và trả về kết quả để tái sử dụng. | Hàm nhận giá bán và số lượng, trả doanh thu. |
| **parameter** (tham số) | Tên biến trong định nghĩa hàm, nhận giá trị khi hàm được gọi. | `def area(width):` có `width` là tham số. |
| **argument** (đối số) | Giá trị được truyền vào hàm tại lúc gọi. | `area(3)` truyền `3` làm đối số. |
| **local variable** (biến cục bộ) | Biến được tạo trong hàm và chỉ truy cập trực tiếp trong phạm vi hàm đó. | `total` khai báo trong `def sum_items(...)`. |
| **global variable** (biến toàn cục) | Biến được định nghĩa ở phạm vi module; hàm có thể đọc, còn muốn gán lại trong hàm cần khai báo `global`. | Hằng cấu hình được đặt ngoài hàm. |
| **anonymous function** (hàm ẩn danh) | Hàm ngắn không cần tên riêng, thường tạo bằng `lambda` cho một biểu thức. | `lambda x: x * 2`. |
| **cross-selling** (bán chéo) | Gợi ý sản phẩm liên quan đến món khách đang mua để khách cân nhắc mua thêm. | Người mua máy ảnh được gợi ý thẻ nhớ. |
| **up-selling** (bán nâng cấp) | Gợi ý phiên bản đắt hơn, nâng cấp hoặc tiện ích bổ sung nhằm tăng giá trị giao dịch. | Gợi ý phiên bản dung lượng cao hơn. |
| **customer segmentation** (phân khúc khách hàng) | Chia khách hàng thành nhóm theo đặc điểm hoặc quy tắc đã chọn để phân tích hay phục vụ phù hợp. | Nhóm theo số lần mua. |
| **DataFrame** (khung dữ liệu) | Cấu trúc dữ liệu dạng bảng gồm hàng và cột, thường dùng để làm việc với dữ liệu có nhãn. | Hàng là sản phẩm-cửa hàng, cột là thuộc tính. |

## 6. Ví dụ minh họa

### Câu hỏi về iterator

Khi cần duyệt mọi sản phẩm trong một danh sách một lần, `for product in products` là cách trực tiếp. Danh sách là iterable; vòng lặp tạo và sử dụng iterator phía sau. Nếu cần tự lấy từng phần tử, có thể dùng `it = iter(products)` rồi gọi `next(it)`. Không nên nhầm danh sách với iterator: danh sách có thể duyệt lại, còn iterator thường tiến về phía trước và có trạng thái hiện tại.

### Câu hỏi về phạm vi biến

Giả sử hàm tính tổng tạo biến `total = 0` bên trong rồi cập nhật theo từng số. Đây là biến cục bộ, nên gọi hàm nhiều lần không làm `total` của lần trước tự lưu lại. Không cần dùng biến toàn cục cho phép tính này; truyền dữ liệu qua tham số và trả kết quả làm hàm dễ kiểm thử hơn. Khai báo `global` chỉ để sửa một biến module thường làm phụ thuộc ẩn, nên không phải lựa chọn tốt cho phép tính độc lập.

### Câu hỏi phân biệt bán chéo và bán nâng cấp

Giả sử khách đang chọn một chiếc máy ảnh. Gợi ý thêm thẻ nhớ liên quan là bán chéo vì đề xuất một sản phẩm đi kèm. Gợi ý đổi sang thân máy phiên bản cao hơn là bán nâng cấp vì đề xuất mặt hàng có giá trị cao hơn. Cả hai đều là kỹ thuật bán hàng; phân biệt dựa vào quan hệ giữa món đang chọn và món được gợi ý.

## 7. Những lỗi thường gặp

- **Điều kiện và vòng lặp:** điều kiện quyết định chọn nhánh; vòng lặp lặp thao tác. Dùng `if` không tự lặp qua danh sách.
- **Iterable và iterator:** iterable là nguồn có thể duyệt; iterator là đối tượng giữ tiến trình duyệt. Gọi `next()` trực tiếp trên một list thường gây lỗi vì list chưa phải iterator.
- **Tham số và đối số:** tham số nằm trong định nghĩa hàm; đối số là giá trị cung cấp khi gọi hàm.
- **`return` và `print`:** `return` đưa kết quả về nơi gọi để tiếp tục tính toán; `print` chỉ hiển thị ra đầu ra.
- **Biến cục bộ và toàn cục:** biến cùng tên bên trong hàm không mặc nhiên là biến module. Truyền đầu vào và trả kết quả làm luồng dữ liệu rõ hơn.
- **Lambda và hàm thông thường:** lambda phù hợp với biểu thức ngắn; hàm `def` phù hợp khi cần nhiều bước, tên rõ nghĩa hoặc tài liệu hóa.
- **Bán chéo và bán nâng cấp:** món liên quan là bán chéo; phiên bản cao cấp hơn hay nâng cấp là bán nâng cấp.
- **Dữ liệu và mô hình:** DataFrame giúp biểu diễn dữ liệu dạng bảng, nhưng tự nó không phải mô hình dự đoán doanh số.

## 8. Câu hỏi ôn tập

### Câu 1

Câu lệnh nào phù hợp để chọn một trong hai cách xử lý dựa trên việc doanh thu có lớn hơn 0 hay không?

A. `if` và `else`  
B. `for` và `range`  
C. `try` và `except`  
D. `lambda` và `return`  

**Đáp án:** A. **Giải thích:** `if` và `else` rẽ nhánh theo điều kiện. Vòng lặp dùng để lặp, `try` xử lý ngoại lệ, còn `lambda` tạo hàm ngắn.

### Câu 2

Cấu trúc nào phù hợp nhất để xử lý lần lượt từng sản phẩm trong danh sách `products`?

A. `if products`  
B. `for product in products`  
C. `return products`  
D. `except product`  

**Đáp án:** B. **Giải thích:** Vòng `for` duyệt các phần tử iterable. Các lựa chọn khác không lặp qua từng phần tử.

### Câu 3

Đúng hay sai: Nhận định sau đúng hay sai: Một danh sách Python và iterator tạo từ danh sách đó luôn là cùng một loại đối tượng và có thể dùng `next()` trực tiếp như nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Danh sách là iterable; cần `iter(danh_sach)` để tạo iterator rồi mới gọi `next()`.

### Câu 4

Trong `def doanh_thu(gia, so_luong):`, từ nào chỉ hai tên nằm trong dấu ngoặc ở phần định nghĩa?

A. Đối số  
B. Giá trị trả về  
C. Tham số  
D. Biến toàn cục  

**Đáp án:** C. **Giải thích:** `gia` và `so_luong` là tham số. Khi gọi hàm bằng các giá trị cụ thể, những giá trị đó là đối số.

### Câu 5

Giả sử Hà muốn viết một hàm ngắn nhân một giá trị với hai để dùng trong thao tác biến đổi dữ liệu. Cách nào hợp với một biểu thức đơn giản?

A. `lambda x: x * 2`  
B. `try: x * 2`  
C. `for x: return 2`  
D. `class x = 2`  

**Đáp án:** A. **Giải thích:** `lambda` biểu diễn hàm ngắn bằng một biểu thức. Các lựa chọn khác không phải cú pháp định nghĩa hàm hợp lệ cho nhiệm vụ này.

### Câu 6

Đúng hay sai: Nhận định sau đúng hay sai: Biến được tạo bên trong một hàm thường là biến cục bộ và không thể truy cập trực tiếp từ phạm vi bên ngoài hàm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Biến cục bộ thuộc phạm vi thực thi của hàm. Muốn dùng kết quả ở bên ngoài, hàm thường trả kết quả bằng `return`.

### Câu 7

Giả sử một cửa hàng gợi ý pin dự phòng cho khách đang mua điện thoại. Đây là kỹ thuật nào?

A. Bán nâng cấp vì mọi món thêm đều đắt hơn  
B. Bán chéo vì pin dự phòng là sản phẩm liên quan  
C. Phân khúc khách hàng vì có hai mặt hàng  
D. Dự đoán doanh số vì cửa hàng đưa ra gợi ý  

**Đáp án:** B. **Giải thích:** Gợi ý sản phẩm liên quan là bán chéo. Tình huống không nói món được gợi ý là phiên bản đắt hơn của điện thoại.

### Câu 8

Giả sử khách đang chọn một máy tính và nhân viên đề nghị phiên bản có cấu hình cao hơn. Kỹ thuật được mô tả là gì?

A. Bán chéo  
B. Duyệt iterator  
C. Phân khúc dữ liệu  
D. Bán nâng cấp  

**Đáp án:** D. **Giải thích:** Đề nghị phiên bản cao cấp hơn là bán nâng cấp. Bán chéo tập trung vào món liên quan khác.

### Câu 9

Trong chương trình tính tổng các số, cách nào giúp hàm trả kết quả để phần khác tiếp tục sử dụng?

A. Dùng `return total`  
B. Chỉ gọi `print(total)`  
C. Đặt `total` thành tên tham số  
D. Dùng `break total`  

**Đáp án:** A. **Giải thích:** `return` chuyển giá trị về nơi gọi. `print` chỉ hiển thị; các lựa chọn còn lại không phù hợp cú pháp hoặc vai trò.

### Câu 10

Bài toán BigMart trong tài liệu khóa học nêu dữ liệu bán hàng năm 2013 gồm bao nhiêu sản phẩm và cửa hàng?

A. 10 sản phẩm tại 1559 cửa hàng  
B. 1559 sản phẩm tại 10 cửa hàng  
C. 2013 sản phẩm tại 10 cửa hàng  
D. 1559 sản phẩm tại 2013 cửa hàng  

**Đáp án:** B. **Giải thích:** Bài toán mô tả 1559 sản phẩm trên 10 cửa hàng ở các thành phố khác nhau. Năm 2013 là năm dữ liệu bán hàng, không phải số lượng cửa hàng hay sản phẩm.

### Câu 11

Những thao tác nào là ví dụ hợp lý về việc dùng hàm trong module này? (chọn nhiều)

A. Kiểm tra một số có phải số nguyên tố hay không  
B. Tính hợp hoặc giao của hai tập hợp  
C. Thống kê số từ trong chuỗi  
D. Dự đoán chính xác doanh số thật mà không cần dữ liệu hay mô hình  

**Đáp án:** A, B, C. **Giải thích:** Đây đều là tác vụ có thể đóng gói trong hàm. D đòi hỏi dữ liệu và phương pháp dự đoán, không thể suy ra chỉ từ việc có hàm.

### Câu 12

Trong một bảng DataFrame phục vụ bài toán BigMart, cách mô tả nào phù hợp nhất?

A. Mỗi hàng bắt buộc là một hàm Python  
B. Mỗi cột là một vòng lặp và hàng là điều kiện  
C. Dữ liệu được sắp theo hàng và cột có nhãn  
D. Mỗi ô bắt buộc lưu một mô hình học máy  

**Đáp án:** C. **Giải thích:** DataFrame là cấu trúc bảng có hàng và cột. Nó chứa dữ liệu, không đồng nghĩa với hàm, vòng lặp hay mô hình.

### Câu 13

Vì sao nên truyền dữ liệu vào hàm qua tham số và nhận kết quả bằng `return` thay vì dựa vào biến toàn cục khi tính một chỉ số?

**Đáp án:** Hàm thể hiện rõ dữ liệu đầu vào và kết quả đầu ra, nên dễ gọi lại và kiểm thử. Cách này cũng giảm phụ thuộc ẩn vào trạng thái bên ngoài hàm.

### Câu 14

Nêu khác biệt giữa iterable và iterator, kèm một ví dụ ngắn bằng Python.

**Đáp án:** Iterable có thể cung cấp phần tử để duyệt, còn iterator lần lượt trả phần tử và giữ trạng thái duyệt. Ví dụ `items = [1, 2]` là iterable; `it = iter(items)` tạo iterator.

## 9. Tóm tắt kiến thức

- Điều kiện chọn nhánh theo dữ liệu; vòng lặp thực hiện lại thao tác trên nhiều phần tử.
- Iterable cung cấp dữ liệu để duyệt; iterator cho phép lấy phần tử tuần tự.
- Hàm gom nhiệm vụ thành đơn vị có tên; tham số nhận dữ liệu, đối số là giá trị truyền khi gọi.
- `return` trả kết quả, còn `print` hiển thị; biến cục bộ thường là lựa chọn phù hợp cho tính toán bên trong hàm.
- Lambda phù hợp với biểu thức ngắn; hàm `def` rõ ràng hơn khi logic có nhiều bước.
- Bán chéo gợi ý món liên quan; bán nâng cấp gợi ý phiên bản cao hơn hoặc tiện ích bổ sung.
- DataFrame biểu diễn dữ liệu dạng bảng; dự đoán doanh số còn cần dữ liệu và một mô hình phù hợp.

## 10. Bài học tiếp theo

Tiếp tục với [Lớp, đối tượng, thuộc tính, phương thức và khởi tạo](../03-lap-trinh-co-cau-truc/01-lop-doi-tuong-thuoc-tinh-phuong-thuc-va-khoi-tao.md) để tìm hiểu cách gom dữ liệu và hành vi liên quan vào cấu trúc đối tượng.
