---
id: "cpp--28"
title: "Ôn tập: Tài nguyên, STL và build"
description: "Hệ thống hóa cách quản lý tài nguyên, chọn công cụ STL, dùng template, tổ chức build và kiểm thử một ứng dụng C++."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "raii", "stl", "cmake"]
objectives:
  - "Giải thích được RAII và chọn đúng con trỏ thông minh theo quyền sở hữu."
  - "So sánh được các container STL và vận dụng iterator, thuật toán cùng lambda."
  - "Mô tả được template, concept, header, ODR và cấu hình build CMake cơ bản."
  - "Phân biệt được lỗi compiler và linker, đồng thời lập kế hoạch kiểm thử và gỡ lỗi."
prerequisites:
  - "Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++"
assessment: true
---

# Ôn tập: Tài nguyên, STL và build

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối quản lý tài nguyên, STL, template, build và kiểm thử thành một quy trình làm ứng dụng C++ có thể bảo trì. Nắm được mối liên hệ giúp bạn chọn công cụ theo nhu cầu và truy nguyên lỗi từ mã nguồn đến chương trình chạy.

## 1. Tổng quan

Module này đi từ vòng đời tài nguyên đến những bước hoàn thiện ứng dụng. RAII giúp tài nguyên được thu hồi cùng vòng đời đối tượng; STL cung cấp container, iterator và thuật toán; template cho phép viết mã tổng quát; hệ thống header và build ghép các phần thành chương trình. Cuối cùng, kiểm thử và debugger giúp xác nhận hành vi, còn cách xử lý lỗi phù hợp giúp ứng dụng phản hồi rõ ràng.

Bài ôn tập gom các ý thành một bản đồ và bộ câu hỏi. Khi làm, hãy giải thích lựa chọn của mình: vì sao dữ liệu cần tra cứu theo khóa thì phù hợp với map, vì sao một tài nguyên chỉ nên có một chủ sở hữu chính, hoặc vì sao lỗi linker khác lỗi cú pháp. Khả năng nêu lý do quan trọng hơn học thuộc tên API.

## 2. Mục tiêu học tập

- [ ] Giải thích mối liên hệ giữa vòng đời đối tượng và vòng đời tài nguyên, đồng thời chọn unique_ptr, shared_ptr hoặc weak_ptr.
- [ ] So sánh vector, array, map, unordered_map và set; vận dụng iterator, vòng lặp theo phạm vi và thuật toán chuẩn.
- [ ] Nhận diện function template, class template, suy luận kiểu, instantiation và vai trò giới thiệu của concept.
- [ ] Trình bày được cách tách header/source, tránh vi phạm ODR, cấu hình CMake và kiểm tra ứng dụng.

## 3. Kiến thức cần chuẩn bị

Ôn lại [RAII và quản lý tài nguyên tự động](./01-raii-va-quan-ly-tai-nguyen-tu-dong.md), [STL: container, iterator và thuật toán](./02-stl-container-iterator-va-thuat-toan.md), [Template và generic programming](./03-template-va-generic-programming.md), [Tổ chức dự án, header và build hiện đại](./04-to-chuc-du-an-header-va-build-hien-dai.md), và [Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++](./05-kiem-thu-go-loi-va-hoan-thien-ung-dung-c.md). Các bài này cung cấp chi tiết; bài hiện tại tập trung kết nối và tự kiểm tra.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["RAII và quyền sở hữu"] --> B["Container và thuật toán STL"]
    B --> C["Template và generic code"]
    C --> D["Header, source và CMake"]
    D --> E["Kiểm thử và debugger"]
    A --> E
```

RAII đặt nền cho việc quản lý tài nguyên an toàn trong các đối tượng và lớp. STL giúp biểu diễn dữ liệu và thao tác trên dữ liệu mà không cần tự viết mọi cấu trúc từ đầu. Template mở rộng các hàm và lớp để làm việc với nhiều kiểu, còn concept có thể ràng buộc những kiểu được chấp nhận.

Khi mã được chia thành nhiều tệp, header công bố giao diện, source chứa định nghĩa phù hợp, và CMake mô tả target cùng cách build. Kiểm thử, warnings, debugger và sanitizer hỗ trợ phát hiện vấn đề ở các giai đoạn khác nhau. Đây là một chuỗi công việc: quản lý tốt từng phần làm cho phần tiếp theo dễ xác minh hơn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **RAII** (quản lý tài nguyên gắn với vòng đời đối tượng) | Tài nguyên được thu nhận khi đối tượng được tạo và giải phóng khi đối tượng bị hủy. Destructor vẫn được gọi khi luồng điều khiển rời phạm vi do ngoại lệ. | Một đối tượng quản lý tệp đóng tệp trong destructor. |
| **constructor** (hàm tạo) | Hàm đặc biệt khởi tạo đối tượng và thường thiết lập trạng thái ban đầu hoặc thu nhận tài nguyên. | Tạo đối tượng quản lý khóa tài nguyên. |
| **destructor** (hàm hủy) | Hàm đặc biệt chạy khi đối tượng kết thúc vòng đời, dùng để giải phóng tài nguyên mà đối tượng sở hữu. | Đóng tài nguyên trước khi rời phạm vi. |
| **std::unique_ptr** (con trỏ sở hữu đơn nhất) | Con trỏ thông minh biểu thị một chủ sở hữu duy nhất; khi chủ sở hữu bị hủy, đối tượng được giải phóng. | Dùng `std::make_unique<T>()` cho đối tượng có một chủ sở hữu. |
| **std::shared_ptr** (con trỏ sở hữu dùng chung) | Con trỏ thông minh cho phép nhiều chủ sở hữu cùng giữ đối tượng; tài nguyên được giải phóng khi chủ sở hữu dùng chung cuối cùng kết thúc. | Dùng khi nhiều thành phần thực sự cùng sở hữu một đối tượng. |
| **std::weak_ptr** (con trỏ quan sát yếu) | Tham chiếu quan sát tới đối tượng do shared_ptr quản lý nhưng không tăng quyền sở hữu, thường dùng để tránh vòng tham chiếu. | Liên kết ngược trong một đồ thị đối tượng. |
| **container** (bộ chứa) | Kiểu dữ liệu lưu và quản lý một tập hợp phần tử. Chọn theo thứ tự, cách tra cứu và nhu cầu kích thước. | `std::vector<int>` lưu dãy số. |
| **iterator** (bộ lặp) | Đối tượng dùng để chỉ vị trí phần tử và di chuyển qua vùng phần tử của container. | `begin()` và `end()` xác định phạm vi. |
| **range-based for** (vòng lặp theo phạm vi) | Cú pháp lặp lần lượt qua các phần tử của một phạm vi mà không cần tự quản lý iterator. | `for (const auto& x : values)`. |
| **lambda** (biểu thức hàm ẩn danh) | Cách định nghĩa một hàm nhỏ tại chỗ, có thể dùng trong thuật toán và nắm bắt biến theo quy tắc capture. | Điều kiện lọc trong `std::find_if`. |
| **std::sort** (thuật toán sắp xếp) | Thuật toán chuẩn sắp xếp các phần tử trong phạm vi iterator theo thứ tự mặc định hoặc comparator. | Sắp xếp một vector số. |
| **std::find_if** (thuật toán tìm theo điều kiện) | Tìm phần tử đầu tiên trong phạm vi thỏa predicate và trả iterator tới phần tử đó, hoặc `end` nếu không có. | Tìm số dương đầu tiên bằng lambda. |
| **invalidation** (mất hiệu lực) | Trạng thái iterator, con trỏ hoặc tham chiếu không còn hợp lệ sau một số thao tác trên container. Quy tắc phụ thuộc container và thao tác. | Thêm phần tử vào vector có thể làm mất hiệu lực iterator khi cấp phát lại. |
| **function template** (mẫu hàm) | Khuôn hàm để trình biên dịch tạo phiên bản phù hợp với kiểu được dùng. | Hàm `min_value` nhận hai giá trị cùng kiểu. |
| **class template** (mẫu lớp) | Khuôn lớp có thể tạo kiểu lớp cho những tham số kiểu khác nhau. | `std::vector<int>` và `std::vector<double>`. |
| **type deduction** (suy luận kiểu) | Trình biên dịch suy ra tham số kiểu từ đối số trong những ngữ cảnh được hỗ trợ. | Gọi hàm template mà không ghi rõ tham số kiểu. |
| **instantiation** (khởi tạo phiên bản template) | Quá trình tạo phiên bản cụ thể của template khi được dùng với kiểu hoặc giá trị tham số nhất định. | Dùng mẫu hàm với `int` tạo phiên bản phù hợp. |
| **concept** (ràng buộc khái niệm) | Cơ chế đặt yêu cầu lên kiểu tham số template, giúp biểu đạt kiểu nào được chấp nhận. | Yêu cầu kiểu hỗ trợ phép so sánh trước khi sắp xếp. |
| **header** (tệp khai báo) | Tệp thường chứa khai báo giao diện cần được chia sẻ giữa các đơn vị biên dịch. | Khai báo hàm trong `.h` hoặc `.hpp`. |
| **source file** (tệp nguồn định nghĩa) | Tệp thường chứa định nghĩa hàm và phần triển khai, được biên dịch thành đơn vị đối tượng. | Định nghĩa hàm đã khai báo trong header. |
| **include guard** (bảo vệ include lặp) | Cấu trúc tiền xử lý ngăn nội dung header được đưa vào lặp nhiều lần trong một đơn vị biên dịch. `#pragma once` là lựa chọn phổ biến được nhiều compiler hỗ trợ. | `#ifndef` / `#define` / `#endif`. |
| **namespace** (không gian tên) | Cơ chế gom tên và tránh xung đột giữa các thành phần. | `std::vector` thuộc namespace `std`. |
| **ODR** (quy tắc một định nghĩa) | Quy tắc của C++ giới hạn định nghĩa thực thể trong chương trình; vi phạm có thể gây lỗi biên dịch hoặc linker, hoặc hành vi không xác định tùy trường hợp. | Định nghĩa cùng một hàm không inline ở nhiều tệp có thể vi phạm ODR. |
| **CMake target** (đích build CMake) | Đơn vị được mô tả trong hệ thống build, như executable hoặc library, cùng nguồn, yêu cầu và liên kết của nó. | Khai báo executable từ nhiều tệp nguồn. |
| **debug/release build** (bản build gỡ lỗi/phát hành) | Cấu hình build thường khác nhau về tối ưu hóa và thông tin gỡ lỗi; lựa chọn cụ thể phụ thuộc toolchain và cấu hình. | Debug thường thuận tiện kiểm tra; Release hướng tới phát hành. |
| **warning** (cảnh báo compiler) | Thông báo về mã đáng nghi hoặc rủi ro tiềm ẩn, dù compiler vẫn có thể tạo chương trình. | Biến được gán nhưng không dùng. |
| **sanitizer** (công cụ phát hiện lỗi khi chạy) | Công cụ chèn kiểm tra để phát hiện một số lỗi bộ nhớ hoặc hành vi khi chương trình chạy trong cấu hình phù hợp. | Dùng sanitizer khi chạy bộ kiểm thử. |
| **compiler error** (lỗi biên dịch) | Lỗi khiến compiler không thể biên dịch mã, thường liên quan cú pháp, kiểu hoặc khai báo. | Gọi hàm với kiểu đối số không phù hợp. |
| **linker error** (lỗi liên kết) | Lỗi khi linker không ghép được các định nghĩa cần thiết giữa những đơn vị đã biên dịch. | Khai báo hàm nhưng thiếu định nghĩa được liên kết. |
| **debugger** (trình gỡ lỗi) | Công cụ cho phép dừng chương trình, kiểm tra trạng thái và thực thi từng bước. | Đặt breakpoint rồi xem giá trị biến. |
| **exception** (ngoại lệ) | Cơ chế báo lỗi bằng cách chuyển luồng điều khiển tới nơi xử lý ngoại lệ phù hợp; nên dùng khi tình huống không thể xử lý thuận tiện bằng giá trị trả về. | Báo lỗi khởi tạo không thể tiếp tục. |

## 6. Ví dụ minh họa

**Câu 2** kiểm tra chọn container. Từ khóa là “danh sách số theo thứ tự nhập, thêm phần tử liên tục”. `std::vector` phù hợp vì lưu dãy có thứ tự và hỗ trợ thêm cuối hiệu quả trung bình khấu hao. `std::array` có kích thước cố định; `set` lưu phần tử duy nhất theo thứ tự sắp xếp; map và unordered_map gắn giá trị với khóa. Vì vậy không chọn container chỉ vì tên quen thuộc.

**Câu 5** kiểm tra quyền sở hữu. `unique_ptr` là lựa chọn mặc định khi chỉ có một chủ sở hữu; có thể chuyển quyền sở hữu khi cần. `shared_ptr` dùng khi nhiều thành phần cùng sở hữu thực sự. `weak_ptr` quan sát mà không tham gia sở hữu, hữu ích để phá vòng tham chiếu. Cả ba đều giúp tránh `delete` thủ công trong luồng thông thường.

**Câu 10** phân biệt giai đoạn lỗi. Nếu compiler báo rằng hàm không được khai báo hoặc kiểu đối số không khớp, hãy kiểm tra mã nguồn, include và kiểu. Nếu mỗi tệp biên dịch được nhưng linker báo thiếu định nghĩa, hãy kiểm tra xem source chứa định nghĩa đã được thêm vào target hay thư viện đã được liên kết chưa. Debugger không thể sửa lỗi liên kết; nó hỗ trợ điều tra hành vi của chương trình đã tạo được.

## 7. Những lỗi thường gặp

- **Sở hữu đơn nhất và dùng chung:** không chọn `shared_ptr` chỉ để “an toàn hơn”. Quyền sở hữu dùng chung làm vòng đời khó theo dõi hơn; nếu liên kết tạo vòng, một nhánh thường cần `weak_ptr`.
- **Iterator hợp lệ và iterator bị invalidation:** thao tác sửa container có thể làm iterator hoặc tham chiếu cũ mất hiệu lực. Sau khi sửa, hãy dựa vào quy tắc của container và thao tác cụ thể, không giả định mọi iterator đều còn dùng được.
- **vector và array:** `vector` có thể thay đổi kích thước; `array` có kích thước cố định. Cả hai đều lưu phần tử theo thứ tự tuần tự.
- **map và unordered_map:** map duy trì thứ tự theo khóa; unordered_map không cam kết thứ tự lặp ổn định và thường dùng bảng băm. Chọn theo nhu cầu chứ không dựa vào thứ tự tình cờ quan sát được.
- **template và mã lặp:** template có ích khi cùng logic áp dụng cho nhiều kiểu. Trừu tượng hóa không cần thiết làm tăng độ khó đọc và thông báo lỗi.
- **header và source:** đưa khai báo vào header không tự cung cấp định nghĩa cho linker. Định nghĩa cần có trong chương trình và source tương ứng cần thuộc target.
- **compiler và linker:** compiler xử lý từng đơn vị nguồn; linker ghép các phần đã biên dịch. Chẩn đoán đúng giai đoạn sẽ rút ngắn thời gian tìm lỗi.
- **giá trị trả về và exception:** dùng giá trị trả về khi lỗi là kết quả dự kiến mà bên gọi cần xử lý trực tiếp; exception phù hợp khi cần truyền lỗi qua nhiều tầng mà không thể tiếp tục thao tác bình thường.

## 8. Câu hỏi ôn tập

### Câu 1

RAII gắn việc giải phóng tài nguyên với điều gì?

A. Vòng đời của đối tượng sở hữu tài nguyên  
B. Thời điểm chương trình in thông báo cuối  
C. Số lần một hàm được gọi trong vòng lặp  
D. Thứ tự tên tệp trong thư mục dự án  

**Đáp án:** A. **Giải thích:** Destructor của đối tượng giải phóng tài nguyên khi đối tượng kết thúc vòng đời; ba lựa chọn còn lại không xác định quyền sở hữu tài nguyên.

### Câu 2

Giả sử chương trình cần lưu dãy số theo thứ tự nhập và thường xuyên thêm phần tử ở cuối. Lựa chọn nào phù hợp nhất?

A. `std::set<int>` vì luôn giữ các phần tử duy nhất theo thứ tự  
B. `std::vector<int>` vì lưu dãy tuần tự và hỗ trợ thay đổi kích thước  
C. `std::map<int, int>` vì mỗi số cần một khóa riêng  
D. `std::array<int, 8>` vì kích thước của dãy luôn tự tăng  

**Đáp án:** B. **Giải thích:** vector hợp với dãy tuần tự có kích thước thay đổi. set loại trùng và sắp xếp; map là ánh xạ khóa-giá trị; array có kích thước cố định.

### Câu 3

Cặp container và đặc điểm nào được ghép đúng?

A. `std::array` — kích thước tự tăng mỗi khi thêm phần tử  
B. `std::unordered_map` — luôn lặp theo thứ tự khóa tăng dần  
C. `std::map` — lưu cặp khóa-giá trị và duy trì thứ tự theo khóa  
D. `std::set` — cho phép nhiều phần tử trùng nhau  

**Đáp án:** C. **Giải thích:** map lưu ánh xạ theo khóa và có thứ tự theo khóa. array có kích thước cố định, unordered_map không cam kết thứ tự khóa, còn set chứa phần tử duy nhất.

### Câu 4

Đúng hay sai: `std::find_if` nhận một điều kiện và trả iterator tới phần tử đầu tiên thỏa điều kiện, hoặc iterator `end` nếu không tìm thấy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là hành vi của thuật toán tìm theo predicate; cần so iterator kết quả với `end` để biết có tìm thấy hay không.

### Câu 5

Giả sử một đối tượng chỉ có một chủ sở hữu và cần tự giải phóng khi chủ sở hữu hết vòng đời. Nên chọn gì?

A. `std::weak_ptr<T>` làm chủ sở hữu duy nhất  
B. Con trỏ thô kèm `delete` ở nhiều nhánh  
C. `std::shared_ptr<T>` trong mọi trường hợp  
D. `std::unique_ptr<T>`  

**Đáp án:** D. **Giải thích:** unique_ptr biểu đạt quyền sở hữu đơn nhất và tự giải phóng đối tượng. weak_ptr không sở hữu; shared_ptr chỉ nên dùng khi cần nhiều chủ sở hữu; tự quản lý delete dễ gây lỗi.

### Câu 6

Trong cấu trúc đối tượng có liên kết hai chiều, một cạnh cần quan sát đối tượng do shared_ptr quản lý nhưng không nên giữ nó sống thêm. Chọn các nhận định đúng (chọn nhiều).

A. `std::weak_ptr` không tăng quyền sở hữu đối tượng  
B. Thay mọi liên kết bằng shared_ptr luôn loại bỏ vòng tham chiếu  
C. `std::weak_ptr` có thể giúp tránh vòng tham chiếu  
D. `std::weak_ptr` tự giải phóng đối tượng ngay khi được tạo  

**Đáp án:** A, C. **Giải thích:** weak_ptr quan sát đối tượng mà không sở hữu, nên có thể phá vòng sở hữu. Nó không tự hủy đối tượng; thay mọi cạnh bằng shared_ptr còn có thể duy trì vòng tham chiếu.

### Câu 7

Đúng hay sai: Sau khi một thao tác trên container làm iterator bị invalidation, chương trình có thể tiếp tục dùng iterator cũ nếu phần tử có vẻ vẫn ở cùng vị trí.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Iterator mất hiệu lực không còn được dùng hợp lệ, kể cả khi địa chỉ hoặc vị trí có vẻ không đổi. Cần tuân thủ quy tắc invalidation của container.

### Câu 8

Một hàm template được gọi với kiểu đối số cụ thể. Quá trình tạo phiên bản phù hợp của template được gọi là gì?

A. Namespace  
B. Instantiation  
C. Invalidation  
D. Linking  

**Đáp án:** B. **Giải thích:** Instantiation tạo phiên bản template cho tham số cụ thể. Các lựa chọn khác lần lượt liên quan phạm vi tên, mất hiệu lực và ghép chương trình.

### Câu 9

Concept trong C++ được dùng chủ yếu để làm gì?

A. Buộc mọi template chỉ nhận kiểu số nguyên  
B. Thay thế hoàn toàn container của STL  
C. Ràng buộc yêu cầu đối với kiểu tham số template  
D. Tự động thêm mọi source file vào target CMake  

**Đáp án:** C. **Giải thích:** Concept diễn đạt yêu cầu kiểu mà template cần. Nó không thay STL hay quyết định cấu hình build.

### Câu 10

Compiler biên dịch các tệp thành công, nhưng linker báo thiếu định nghĩa của một hàm đã khai báo. Nên kiểm tra hướng nào trước?

A. Đổi mọi iterator thành con trỏ thô  
B. Thêm breakpoint vào hàm chưa được tạo trong chương trình  
C. Bật vòng lặp theo phạm vi cho mọi container  
D. Kiểm tra định nghĩa hàm và việc source chứa nó có thuộc target hay không  

**Đáp án:** D. **Giải thích:** Lỗi linker thường cho biết định nghĩa cần thiết không được cung cấp hoặc không được liên kết. Breakpoint chỉ hữu ích khi chương trình có thể chạy; thay iterator hay vòng lặp không giải quyết thiếu định nghĩa.

### Câu 11

Đúng hay sai: `#pragma once` và include guard đều nhằm ngăn header được xử lý lặp trong cùng một đơn vị biên dịch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai đều được dùng để tránh include lặp; include guard dựa trên điều kiện tiền xử lý, còn mức hỗ trợ pragma phụ thuộc compiler.

### Câu 12

Trong một ứng dụng nhiều tệp, vai trò thường gặp của header và source là gì?

A. Header chứa giao diện khai báo; source chứa định nghĩa triển khai  
B. Header bắt buộc chứa hàm main; source chỉ chứa comment  
C. Header được linker chạy trước; source chỉ dùng khi debug  
D. Header thay thế CMake; source thay thế debugger  

**Đáp án:** A. **Giải thích:** Tách khai báo và định nghĩa giúp nhiều tệp dùng chung giao diện. CMake cấu hình target, còn debugger hỗ trợ gỡ lỗi; các phương án kia gán sai vai trò.

### Câu 13

Đúng hay sai: Debugger có thể đặt breakpoint và cho phép kiểm tra giá trị biến tại một thời điểm thực thi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Breakpoint dừng chương trình tại vị trí chọn để người phát triển quan sát trạng thái và thực thi từng bước.

### Câu 14

Giả sử một thao tác có thể thất bại theo cách bên gọi dự kiến xử lý ngay bằng cách kiểm tra kết quả. Cách truyền lỗi nào thường phù hợp?

A. Bỏ qua lỗi để hàm luôn trả thành công  
B. Dùng giá trị trả về biểu diễn thành công hoặc thất bại  
C. Gọi `delete` để báo lỗi cho bên gọi  
D. In cảnh báo rồi tiếp tục như thể dữ liệu hợp lệ  

**Đáp án:** B. **Giải thích:** Giá trị trả về phù hợp khi bên gọi cần kiểm tra lỗi như một phần của luồng bình thường. Exception có thể phù hợp khi lỗi cần truyền qua nhiều tầng; bỏ qua hoặc che lỗi làm trạng thái khó tin cậy.

### Câu 15

Nêu một quy trình ngắn để điều tra lỗi khi một ứng dụng C++ nhiều tệp không hoạt động đúng.

**Đáp án:** Đọc thông báo compiler hoặc linker để xác định giai đoạn lỗi. Nếu chương trình chạy nhưng sai hành vi, tái hiện bằng kiểm thử, đặt breakpoint kiểm tra giá trị, rồi sửa và chạy lại kiểm thử; có thể dùng warnings và sanitizer để phát hiện thêm vấn đề.

## 9. Tóm tắt kiến thức

- RAII gắn thu nhận và giải phóng tài nguyên với vòng đời đối tượng; ưu tiên quyền sở hữu đơn nhất khi phù hợp.
- `unique_ptr`, `shared_ptr` và `weak_ptr` biểu đạt các vai trò sở hữu khác nhau; tránh vòng tham chiếu và không dùng `delete` thủ công trong luồng thông thường.
- Chọn container theo thứ tự, khóa, tính duy nhất và khả năng thay đổi kích thước; dùng iterator, range-based for và thuật toán chuẩn có predicate phù hợp.
- Template hỗ trợ generic programming; suy luận kiểu và instantiation tạo phiên bản cụ thể, concept giúp ràng buộc kiểu, còn abstraction không cần thiết làm mã khó hiểu.
- Header, source, namespace, include guard hoặc pragma once, ODR và CMake target cùng định hình cách tổ chức nhiều tệp.
- Compiler, linker, debugger, kiểm thử, warnings và sanitizer giúp phát hiện các lớp vấn đề khác nhau; chọn giá trị trả về hoặc exception tùy cách bên gọi cần xử lý lỗi.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là xây dựng một ứng dụng C++ nhiều tệp có kiểm thử, xử lý lỗi và tài liệu build.
