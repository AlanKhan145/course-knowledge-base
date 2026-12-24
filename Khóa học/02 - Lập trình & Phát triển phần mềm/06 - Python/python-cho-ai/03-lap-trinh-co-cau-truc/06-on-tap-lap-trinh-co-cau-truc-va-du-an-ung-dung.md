---
id: "pyai--18"
title: "Ôn tập: Lập trình có cấu trúc và dự án ứng dụng"
description: "Hệ thống hóa kiến thức về lớp, kế thừa, hàm và tổ chức dự án để thiết kế, kiểm tra chương trình Python xử lý dữ liệu."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["python", "tri-tue-nhan-tao", "lap-trinh-co-cau-truc", "du-an-du-lieu"]
objectives:
  - "Giải thích được vai trò của lớp, đối tượng, thuộc tính, phương thức và hàm trong một chương trình Python."
  - "So sánh thuộc tính đối tượng với biến lớp, kế thừa với ghi đè phương thức."
  - "Vận dụng hàm và lambda để xử lý phương trình, danh sách, DataFrame và vector."
  - "Lập kế hoạch kiểm tra và tổ chức một dự án dữ liệu nhỏ có thể chạy lại."
prerequisites:
  - "Dự án dữ liệu tự sinh 1: bán hàng và khách hàng"
assessment: true
---

# Ôn tập: Lập trình có cấu trúc và dự án ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các kỹ thuật lập trình thành một quy trình giải quyết bài toán dữ liệu: chia chức năng, mô hình hóa đối tượng, tổ chức mã và kiểm tra kết quả. Nắm được các mối nối này giúp dự án Python dễ đọc, sửa và mở rộng.

## 1. Tổng quan

Module này đưa bạn từ việc tổ chức mã đến cách nghĩ về một dự án ứng dụng. Bạn đã học lớp và đối tượng; kế thừa, đa hình, module và package; xác định bài toán churn; chuẩn bị môi trường và thư viện; rồi tạo dữ liệu bán hàng và khách hàng để thực hành. Những chủ đề ấy bổ sung cho kỹ năng hàm, cấu trúc dữ liệu, vòng lặp, xử lý tệp và kiểm thử đã học trước đó.

Bài ôn tập tập trung vào việc chọn đúng công cụ cho đúng vai trò. Hàm phù hợp cho một phép biến đổi có đầu vào và đầu ra rõ ràng. Lớp gom dữ liệu cùng hành vi gắn với một thực thể. Module giúp chia mã theo trách nhiệm, còn package gom các module liên quan. Trong dự án, dữ liệu cần được tạo hoặc đọc, kiểm tra, biến đổi, tóm tắt và trình bày; mỗi bước nên đủ rõ để kiểm tra độc lập.

## 2. Mục tiêu học tập

- [ ] Giải thích được mối liên hệ giữa hàm, lớp, đối tượng, module và package.
- [ ] Phân biệt được thuộc tính đối tượng, biến lớp, khởi tạo và ghi đè phương thức.
- [ ] Chọn cách tổ chức phù hợp cho các bài toán truy vấn, thống kê và thao tác vector.
- [ ] Nêu được các bước kiểm tra dữ liệu và mã trong một dự án ứng dụng nhỏ.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng](../02-dieu-khien-va-ham/02-khai-bao-ham-tham-so-pham-vi-bien-lambda-va-phan.md) để nhớ cách đóng gói phép tính. [Kiểm thử, gỡ lỗi và tổ chức bài tập](../02-dieu-khien-va-ham/05-kiem-thu-go-loi-va-to-chuc-bai-tap.md) nhắc lại cách kiểm tra trường hợp biên. [Lớp, đối tượng, thuộc tính, phương thức và khởi tạo](./01-lop-doi-tuong-thuoc-tinh-phuong-thuc-va-khoi-tao.md) và [Kế thừa, đa hình, module và package](./02-ke-thua-da-hinh-module-va-package.md) là nền tảng trực tiếp của phần thuật ngữ. Bài thực hành gần nhất là [Dự án dữ liệu tự sinh 1: bán hàng và khách hàng](./05-du-an-du-lieu-tu-sinh-1-ban-hang-va-khach-hang.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Bài toán"] --> B["Dữ liệu"]
B --> C["Hàm xử lý"]
C --> D["Lớp và đối tượng"]
D --> E["Module và package"]
E --> F["Môi trường thư viện"]
F --> G["Kiểm tra kết quả"]
G --> H["Ứng dụng dữ liệu"]
```

Một dự án bắt đầu bằng câu hỏi cần giải quyết, chẳng hạn muốn hiểu khách hàng nào có nguy cơ rời bỏ. Dữ liệu phải có cấu trúc đủ rõ để hàm có thể xử lý và kết quả có thể kiểm tra. Lớp hữu ích khi cần giữ trạng thái cùng các hành động của một thực thể; không phải thao tác nào cũng cần biến thành lớp. Module và package giúp nhóm mã theo nhiệm vụ, còn môi trường Python giúp quản lý thư viện cần thiết. Cuối cùng, kiểm tra đầu vào và kết quả làm giảm khả năng hiểu sai dữ liệu hoặc phát hiện lỗi quá muộn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Procedural-oriented** (hướng thủ tục) | Cách tổ chức chương trình quanh các hàm và chuỗi bước xử lý. Hàm có thể được gọi từ phần khác của chương trình. | Hàm tính tổng doanh thu nhận danh sách đơn hàng. |
| **Object-oriented** (hướng đối tượng) | Cách tổ chức chương trình quanh lớp mô tả loại thực thể và các đối tượng được tạo từ lớp đó. | Lớp `Customer` mô tả một khách hàng. |
| **Class** (lớp) | Khuôn mẫu định nghĩa các thuộc tính và phương thức chung cho những đối tượng cùng loại. | Lớp `Rectangle` quy định chiều rộng, chiều cao và cách tính diện tích. |
| **Object / instance** (đối tượng / thể hiện) | Một thực thể cụ thể được tạo từ lớp, có trạng thái riêng trong bộ nhớ. | Một hình chữ nhật có chiều rộng và chiều cao cụ thể. |
| **Attribute** (thuộc tính) | Dữ liệu gắn với lớp hoặc với một đối tượng. Thuộc tính đối tượng thường lưu trạng thái riêng của từng đối tượng. | `self.width` lưu chiều rộng của hình chữ nhật hiện tại. |
| **Class variable** (biến lớp) | Biến được khai báo trên lớp và thường được các thể hiện dùng chung, trừ khi bị che bởi thuộc tính cùng tên trên đối tượng. | `kind = "customer"` khai báo trong thân lớp. |
| **Method** (phương thức) | Hàm được định nghĩa trong lớp, thường thao tác trên đối tượng và nhận `self` làm tham số đầu. | `area(self)` trả về diện tích hình chữ nhật. |
| **Constructor / initializer** (phương thức khởi tạo) | Trong Python, `__init__` khởi tạo trạng thái cho đối tượng vừa được tạo; tham số đầu tiên theo quy ước là `self`. | `__init__(self, width, height)` gán hai thuộc tính. |
| **Inheritance** (kế thừa) | Cơ chế lớp con nhận thành viên từ lớp cha và có thể bổ sung hoặc điều chỉnh hành vi. | `OnlineCustomer` kế thừa `Customer`. |
| **Derived class / subclass** (lớp dẫn xuất / lớp con) | Lớp được định nghĩa dựa trên một lớp cha, có thể thêm thuộc tính hoặc phương thức. | Lớp khách hàng trực tuyến mở rộng lớp khách hàng. |
| **Override** (ghi đè) | Lớp con định nghĩa phương thức cùng tên để cung cấp hành vi phù hợp với lớp con. | Lớp con ghi đè phương thức mô tả loại khách hàng. |
| **Polymorphism** (đa hình) | Khả năng gọi cùng một giao diện phương thức trên các đối tượng khác loại và để từng đối tượng thực hiện hành vi riêng. | Gọi `describe()` trên nhiều loại khách hàng. |
| **Module** (mô-đun) | Một tệp Python chứa mã có thể được nhập và sử dụng ở nơi khác. | Tệp `statistics_tools.py` chứa hàm tóm tắt dữ liệu. |
| **Package** (gói) | Cách tổ chức nhiều module có liên quan thành một đơn vị có cấu trúc. | Gói `analytics` chứa module đọc và phân tích dữ liệu. |
| **Lambda** (hàm lambda) | Hàm ẩn danh ngắn, thường dùng cho một biểu thức đơn giản tại nơi cần hàm. | `lambda x: x * 2` nhân đầu vào với hai. |
| **DataFrame** (khung dữ liệu) | Cấu trúc dữ liệu dạng bảng gồm các hàng và cột, thường dùng trong phân tích dữ liệu. | Bảng đơn hàng có cột khách hàng và doanh thu. |
| **Churn / attrition** (rời bỏ khách hàng) | Tình trạng khách hàng ngừng sử dụng hoặc rời dịch vụ theo cách được bài toán định nghĩa. Phân tích cần làm rõ nhãn và khoảng thời gian. | Xác định nhóm khách hàng không còn hoạt động trong kỳ quan sát. |
| **Environment** (môi trường Python) | Không gian chạy Python với phiên bản và các thư viện được cài đặt cho dự án. | Môi trường riêng chứa thư viện cần đọc bảng dữ liệu. |

Hai kiểu tổ chức thủ tục và hướng đối tượng có thể cùng tồn tại trong một chương trình Python. Lớp không tự làm chương trình “tốt hơn”; dùng lớp khi mô hình thực thể và trạng thái giúp mã rõ hơn. Với các phép tính ngắn, hàm thuần thường dễ kiểm tra hơn.

## 6. Ví dụ minh họa

**Câu khó: phân biệt thuộc tính đối tượng với biến lớp.** Giả sử mỗi khách hàng có tên riêng, nhưng tất cả cùng có một nhãn loại dữ liệu. Tên nên là thuộc tính đối tượng, vì mỗi thể hiện cần một giá trị khác nhau. Nhãn dùng chung có thể là biến lớp nếu các đối tượng thực sự chia sẻ ý nghĩa đó. Nếu gán một thuộc tính cùng tên trực tiếp lên một đối tượng, thao tác đó thường tạo hoặc cập nhật thuộc tính của riêng đối tượng, không cập nhật biến lớp cho mọi thể hiện.

**Câu khó: constructor của lớp con.** Khi lớp con định nghĩa `__init__` riêng, Python không tự động gọi `__init__` của lớp cha. Lớp con cần chủ động gọi `super().__init__(width, height)` nếu muốn phần khởi tạo của cha chạy, rồi gán thêm trạng thái riêng. Vì vậy, phát biểu “constructor lớp con bao giờ cũng gọi constructor lớp cha” là không chính xác. Khi lớp con không định nghĩa `__init__`, phương thức khởi tạo được tra cứu theo quy tắc kế thừa.

**Câu khó: chọn hàm hay lambda cho phép toán vector.** Giả sử đầu vào là hai danh sách số và một chuỗi `"add"`, `"subtract"` hoặc `"dot"`. Cần kiểm tra độ dài hai vector trước; cộng và trừ theo từng vị trí, còn tích vô hướng là tổng các tích cặp tương ứng. Lambda có thể biểu diễn phép tính đơn giản, nhưng chuỗi điều kiện chọn phép toán, kiểm tra đầu vào và thông báo lỗi thường nên nằm trong hàm có tên để dễ đọc và kiểm thử. Với vector `[1, 2]` và `[3, 4]`, tích vô hướng tính tay là $1\times3 + 2\times4 = 11$.

## 7. Những lỗi thường gặp

- **Lớp và đối tượng:** lớp là khuôn mẫu; đối tượng là một thể hiện cụ thể. Không nên nói một lớp đã lưu trạng thái riêng của từng khách hàng.
- **Thuộc tính đối tượng và biến lớp:** thuộc tính đối tượng gắn với từng thể hiện; biến lớp thuộc phạm vi lớp và thường được chia sẻ. Danh sách hoặc từ điển mutable đặt ở cấp lớp có thể bị nhiều đối tượng dùng chung ngoài dự kiến.
- **`self` và tên lớp:** `self` trỏ tới đối tượng hiện tại theo quy ước, không phải từ khóa đặc biệt của Python. Đổi tên tham số đầu tiên vẫn chạy nhưng làm mã khó đọc và không theo quy ước.
- **`__init__` và tạo đối tượng:** `__init__` thiết lập trạng thái sau khi đối tượng được cấp phát; nó không phải nơi tự mình cấp phát đối tượng theo nghĩa kỹ thuật.
- **Kế thừa và gọi constructor cha:** constructor của lớp con không tự gọi constructor cha khi lớp con có `__init__` riêng. Dùng `super()` khi cần khởi tạo phần thuộc lớp cha.
- **Ghi đè và nạp chồng:** ghi đè là lớp con thay hành vi phương thức kế thừa. Python không tự chọn nhiều phiên bản phương thức chỉ dựa trên số lượng hoặc kiểu tham số như một số ngôn ngữ có nạp chồng.
- **Hàm và phương thức:** phương thức là hàm được định nghĩa trong lớp; cách gọi thường cung cấp đối tượng làm `self`.
- **Module và package:** module thường là một tệp Python; package là nhóm module có tổ chức. Không đặt mọi chức năng vào một tệp dài nếu việc tách theo trách nhiệm làm mã dễ hiểu hơn.
- **Thống kê và mô hình:** bảng thống kê mô tả giúp hiểu dữ liệu, nhưng không tự chứng minh nguyên nhân và không thay thế bước xác định mục tiêu dự đoán.

## 8. Câu hỏi ôn tập

### Câu 1

Thành phần nào phù hợp nhất để mô tả một khuôn mẫu có thuộc tính và phương thức dùng tạo nhiều thực thể cùng loại?

A. Một lớp định nghĩa thuộc tính và phương thức chung  
B. Một biến cục bộ chỉ sống trong một lần gọi hàm  
C. Một vòng lặp lặp qua các hàng dữ liệu  
D. Một package chỉ chứa cấu hình cài đặt thư viện  

**Đáp án:** A. **Giải thích:** Lớp định nghĩa cấu trúc và hành vi để tạo các đối tượng. Vòng lặp chỉ lặp thao tác; biến cục bộ không phải khuôn mẫu; package tổ chức module chứ không thay vai trò lớp.

### Câu 2

Giả sử Mai tạo hai đối tượng hình chữ nhật từ cùng một lớp. Mỗi hình có chiều rộng khác nhau. Nên lưu chiều rộng ở đâu?

A. Trong một biến toàn cục dùng chung cho cả chương trình  
B. Trong thuộc tính của từng đối tượng  
C. Trong tên package của lớp hình chữ nhật  
D. Trong chuỗi tài liệu `__doc__` của lớp  

**Đáp án:** B. **Giải thích:** Chiều rộng là trạng thái riêng của mỗi hình nên đặt trên từng đối tượng. Biến toàn cục chia sẻ trạng thái; package chỉ tổ chức mã; `__doc__` mô tả lớp.

### Câu 3

Đúng hay sai: Nhận định sau đúng hay sai: Trong một phương thức thông thường, `self` là tên quy ước cho tham số nhận đối tượng hiện tại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `self` là quy ước phổ biến để tham chiếu đối tượng đang gọi phương thức; bản thân từ này không phải từ khóa đặc biệt.

### Câu 4

Cách nào phù hợp để lớp con chủ động chạy phần khởi tạo của lớp cha khi lớp con có `__init__` riêng?

A. Gọi tên package của lớp cha bên trong `__init__`  
B. Khai báo thêm một biến lớp cùng tên với `self`  
C. Gọi `super().__init__(width, height)` với đối số cần thiết  
D. Đổi tên `__init__` của lớp con thành `constructor`  

**Đáp án:** C. **Giải thích:** `super().__init__(width, height)` gọi phương thức khởi tạo kế tiếp theo thứ tự phân giải phương thức. Package và biến lớp không gọi constructor; tên `constructor` không được Python tự nhận là phương thức khởi tạo.

### Câu 5

Giả sử một lớp con định nghĩa lại phương thức `describe()` để mô tả loại khách hàng của nó. Hành động này được gọi là gì?

A. Đóng gói module  
B. Khởi tạo mặc định  
C. Tạo biến lớp  
D. Ghi đè phương thức  

**Đáp án:** D. **Giải thích:** Lớp con định nghĩa hành vi cho phương thức kế thừa cùng tên là ghi đè. Các lựa chọn còn lại nói về khái niệm khác.

### Câu 6

Trong một module thống kê, chức năng nào phù hợp nhất với một hàm nhận dữ liệu bảng và trả về các số mô tả?

A. Trả về một gói Python đã cài đặt  
B. Tóm tắt các cột số của DataFrame  
C. Đổi mọi đối tượng thành lớp cha  
D. Tạo biến lớp cho từng hàng dữ liệu  

**Đáp án:** B. **Giải thích:** Hàm có thể nhận DataFrame và trả về kết quả thống kê mô tả. Các lựa chọn khác không mô tả mục tiêu thống kê.

### Câu 7

Đúng hay sai: Nhận định sau đúng hay sai: Nếu lớp con tự định nghĩa `__init__`, Python luôn gọi constructor lớp cha tự động trước khi chạy constructor lớp con.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi lớp con định nghĩa `__init__`, cần gọi `super().__init__(width, height)` nếu muốn chạy khởi tạo của lớp cha. Lớp con không có `__init__` riêng thì có thể kế thừa phương thức khởi tạo qua cơ chế tra cứu.

### Câu 8

Với hai vector `[1, 2]` và `[3, 4]`, tích vô hướng tính tay bằng bao nhiêu?

A. 10  
B. 14  
C. 11  
D. 24  

**Đáp án:** C. **Giải thích:** Tích vô hướng là $1\times3 + 2\times4 = 3 + 8 = 11$. Tổng từng vector là 3 và 7; nhân hai tổng cho 21, không phải tích vô hướng.

### Câu 9

Một hàm truy vấn danh sách câu hỏi và câu trả lời cần làm gì để hữu ích?

A. Nhận dữ liệu đầu vào, xác định điều kiện truy vấn và trả về mục phù hợp  
B. Luôn sửa trực tiếp mọi phần tử trước khi biết yêu cầu  
C. Đổi danh sách thành tên một lớp cha  
D. Cài lại Python mỗi lần hàm được gọi  

**Đáp án:** A. **Giải thích:** Hàm truy vấn cần thể hiện rõ đầu vào, tiêu chí tìm kiếm và kết quả trả về. Các lựa chọn khác không liên quan hoặc gây tác dụng phụ không cần thiết.

### Câu 10

Những nhận định nào đúng về lambda? (chọn nhiều)

A. Lambda phù hợp cho biểu thức ngắn, đơn giản  
B. Lambda luôn thay thế được mọi hàm có tên  
C. Lambda trong Python chỉ chứa một biểu thức  
D. Lambda tự kiểm tra mọi đầu vào dữ liệu  

**Đáp án:** A, C. **Giải thích:** Lambda tạo hàm ẩn danh với một biểu thức. Nó không thay thế tốt hàm nhiều bước và không tự xác thực đầu vào.

### Câu 11

Giả sử An chia dự án thành tệp đọc dữ liệu và tệp phân tích dữ liệu. Mỗi tệp Python có thể được nhập để dùng ở phần khác được gọi là gì?

A. Instance  
B. Attribute  
C. Module  
D. Constructor  

**Đáp án:** C. **Giải thích:** Một tệp Python có thể đóng vai trò module. Instance là đối tượng, attribute là thuộc tính và constructor khởi tạo đối tượng.

### Câu 12

Đúng hay sai: Nhận định sau đúng hay sai: Một phép gán `b = a` với đối tượng thường tạo ra bản sao độc lập hoàn toàn của đối tượng mà `a` tham chiếu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép gán thường làm `b` tham chiếu cùng đối tượng với `a`; nó không tự sao chép sâu đối tượng. Muốn bản sao độc lập cần chọn cách sao chép phù hợp với cấu trúc dữ liệu.

### Câu 13

Nêu ngắn gọn sự khác nhau giữa module và package trong một dự án Python.

**Đáp án:** Module thường là một tệp Python có thể nhập vào chương trình. Package tổ chức nhiều module liên quan thành một cấu trúc có thể nhập và phân phối.

### Câu 14

Nêu hai bước hợp lý trước khi tin vào kết quả phân tích từ dữ liệu khách hàng.

**Đáp án:** Kiểm tra cấu trúc và chất lượng dữ liệu, chẳng hạn cột cần thiết, giá trị thiếu và kiểu dữ liệu. Sau đó kiểm tra logic xử lý bằng các trường hợp đại diện và đối chiếu kết quả với kỳ vọng của bài toán.

## 9. Tóm tắt kiến thức

- Hàm chia một nhiệm vụ thành phần có đầu vào, xử lý và đầu ra rõ ràng.
- Lớp là khuôn mẫu; đối tượng là thể hiện có trạng thái cụ thể.
- `__init__` khởi tạo trạng thái; `self` tham chiếu đối tượng hiện tại theo quy ước.
- Kế thừa giúp lớp con nhận hành vi; ghi đè điều chỉnh phương thức, còn `super()` gọi hành vi lớp cha khi cần.
- Module và package chia mã thành các đơn vị dễ quản lý; môi trường Python chứa phiên bản và thư viện của dự án.
- Hàm thống kê mô tả, truy vấn hoặc thao tác vector nên xác thực đầu vào và trả về kết quả có ý nghĩa.
- Dự án dữ liệu cần nối câu hỏi, dữ liệu, xử lý và kiểm tra kết quả trước khi diễn giải.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ học [Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA](../04-toan-va-du-lieu/01-vector-ma-tran-he-phuong-trinh-tri-rieng-hiep.md), nền tảng toán học để biểu diễn và phân tích dữ liệu cho AI.
