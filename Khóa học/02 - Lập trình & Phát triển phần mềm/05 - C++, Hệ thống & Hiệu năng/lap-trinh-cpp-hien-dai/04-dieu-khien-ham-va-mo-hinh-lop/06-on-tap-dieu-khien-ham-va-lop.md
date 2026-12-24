---
id: "cpp--22"
title: "Ôn tập: Điều khiển, hàm và lớp"
description: "Hệ thống hóa điều khiển luồng, thiết kế hàm, container, con trỏ và lớp để phân tích và viết chương trình C++ an toàn hơn."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "ham", "lop"]
objectives:
  - "Giải thích và lựa chọn cấu trúc điều khiển phù hợp với bài toán."
  - "So sánh cách truyền tham số, container và cách biểu diễn quyền sở hữu."
  - "Nhận diện lỗi biên, tham chiếu treo và truy cập con trỏ không hợp lệ."
  - "Vận dụng đóng gói để thiết kế lớp nhỏ có giao diện rõ ràng."
prerequisites:
  - "Lớp, đối tượng và đóng gói"
assessment: true
---

# Ôn tập: Điều khiển, hàm và lớp

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các quyết định về luồng điều khiển, hàm, dữ liệu và lớp thành một cách suy nghĩ thống nhất. Nắm được chúng giúp chương trình xử lý đủ tình huống, dễ kiểm tra và hạn chế lỗi vòng đời dữ liệu.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ việc điều khiển thứ tự thực hiện bằng rẽ nhánh và vòng lặp. Sau đó, ta gom thao tác thành hàm, chọn cách truyền dữ liệu phù hợp, rồi làm việc với tập phần tử qua mảng và container. Con trỏ, tham chiếu và quyền sở hữu giúp hiểu dữ liệu nằm ở đâu, ai có thể truy cập và khi nào truy cập đó còn hợp lệ. Cuối cùng, lớp gom trạng thái cùng thao tác và bảo vệ các quy tắc của đối tượng.

Bài ôn này giúp bạn chọn công cụ theo yêu cầu thay vì ghi nhớ cú pháp rời rạc. Một chương trình nhỏ thường cần phối hợp nhiều ý: đọc một dãy số, kiểm tra đầu vào, gọi hàm tính toán và lưu kết quả trong một đối tượng. Các lỗi thường xuất hiện ở ranh giới: chỉ số cuối, con trỏ null, tham chiếu đến dữ liệu đã hết vòng đời hoặc trạng thái lớp không còn hợp lệ.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích khi nào dùng `if`, `switch`, `for`, `while` và range-based `for`.
- [ ] Phân biệt tham trị, tham chiếu, `const` reference và giá trị trả về.
- [ ] Chọn mảng tích hợp, `std::array` hoặc `std::vector` và nhận diện nguy cơ mất hiệu lực tham chiếu.
- [ ] Mô tả cách đóng gói trạng thái trong lớp và phát hiện lỗi con trỏ, vòng đời.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên xem lại [Rẽ nhánh, vòng lặp và xử lý tình huống](./01-re-nhanh-vong-lap-va-xu-ly-tinh-huong.md), [Hàm, tham số và thiết kế giao diện](./02-ham-tham-so-va-thiet-ke-giao-dien.md), [Mảng, std::array và std::vector](./03-mang-std-array-va-std-vector.md), [Con trỏ, tham chiếu và quyền sở hữu](./04-con-tro-tham-chieu-va-quyen-so-huu.md) và bài trước [Lớp, đối tượng và đóng gói](./05-lop-doi-tuong-va-dong-goi.md). Bạn cần biết biến, kiểu dữ liệu, biểu thức và cách đọc mã C++ cơ bản.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
    A["Điều khiển luồng"] --> B["Hàm và giao diện"]
    B --> C["Container và phần tử"]
    C --> D["Con trỏ và tham chiếu"]
    D --> E["Vòng đời và quyền sở hữu"]
    B --> F["Lớp và đóng gói"]
    C --> F
    E --> F
```

Điều khiển luồng quyết định bước tiếp theo và số lần lặp. Hàm đặt tên cho một trách nhiệm, đồng thời xác định dữ liệu đi vào và kết quả đi ra. Container quản lý một nhóm phần tử; cách truy cập phần tử cần tôn trọng giới hạn và vòng đời. Con trỏ và tham chiếu là cách truy cập đối tượng, còn quyền sở hữu cho biết ai chịu trách nhiệm về vòng đời. Lớp dùng các ý này để giữ trạng thái hợp lệ qua một giao diện có chủ đích.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **branching** (rẽ nhánh) | Chọn một nhánh thực thi dựa trên điều kiện; dùng `if` cho điều kiện tổng quát, `switch` cho lựa chọn theo giá trị rời rạc phù hợp. | `if (n > 0) { ... }` |
| **loop** (vòng lặp) | Lặp thao tác khi còn cần; `for` thường hợp với số lần/tiến trình rõ, `while` với điều kiện tiếp tục, range-based `for` với từng phần tử. | `for (int x : values) { ... }` |
| **boundary condition** (điều kiện biên) | Trường hợp tại giới hạn hoặc tập rỗng cần được kiểm tra để tránh sai chỉ số hay lặp sai. | Kiểm tra `i < v.size()` trước khi truy cập `v[i]`. |
| **function prototype** (khai báo hàm) | Khai báo tên, kiểu trả về và tham số để nơi gọi biết giao diện hàm trước phần định nghĩa. | `int sum(int, int);` |
| **pass by value** (truyền tham trị) | Hàm nhận bản sao đối số; sửa bản sao không sửa biến bên gọi. | `void f(int n);` |
| **pass by reference** (truyền tham chiếu) | Hàm nhận bí danh của đối tượng; có thể sửa đối tượng nếu tham số không phải `const`. | `void clear(std::vector<int>& v);` |
| **const reference** (tham chiếu hằng) | Tham chiếu chỉ đọc, thường tránh sao chép đối tượng lớn và không cho hàm sửa đối tượng qua tham số đó. | `void show(const std::string& s);` |
| **overload** (nạp chồng hàm) | Nhiều hàm cùng tên có danh sách tham số khác nhau để biểu đạt thao tác tương ứng. | `print(int)` và `print(std::string)` |
| **scope** (phạm vi tên) | Vùng chương trình nơi một tên được nhìn thấy và có thể dùng. | Biến cục bộ chỉ dùng trong khối khai báo. |
| **integrated array** (mảng tích hợp) | Dãy phần tử kích thước cố định kiểu ngôn ngữ; việc quản lý kích thước và biên ít tiện hơn container chuẩn. | `int a[3]{};` |
| **std::array** | Container chuẩn có kích thước cố định, biết kích thước và tương thích với giao diện thư viện chuẩn. | `std::array<int, 3> a{};` |
| **std::vector** | Container chuẩn có kích thước động, lưu phần tử liên tiếp và có thể thay đổi kích thước. | `std::vector<int> scores;` |
| **iterator invalidation** (mất hiệu lực iterator) | Iterator, con trỏ hoặc tham chiếu cũ có thể không còn hợp lệ sau thao tác container như tăng dung lượng vector. | Sau `push_back`, kiểm tra quy tắc mất hiệu lực trước khi dùng tham chiếu cũ. |
| **pointer** (con trỏ) | Đối tượng lưu địa chỉ; có thể không trỏ tới đối tượng hợp lệ và cần kiểm tra trước khi dereference. | `int* p = nullptr;` |
| **reference** (tham chiếu) | Bí danh gắn với một đối tượng khi khởi tạo; không phải con trỏ có thể đổi sang `nullptr`. | `int& r = value;` |
| **dereference** (giải tham chiếu) | Dùng `*` để truy cập đối tượng mà con trỏ trỏ tới; chỉ hợp lệ khi con trỏ hợp lệ. | `if (p) { use(*p); }` |
| **ownership** (quyền sở hữu) | Trách nhiệm quản lý vòng đời tài nguyên hoặc đối tượng; thiết kế rõ chủ sở hữu giúp tránh rò rỉ và truy cập sau khi hủy. | Ưu tiên container hoặc con trỏ thông minh khi cần sở hữu động. |
| **encapsulation** (đóng gói) | Giữ dữ liệu và quy tắc thay đổi bên trong lớp, cung cấp thao tác công khai có kiểm soát. | `private` dữ liệu, `public` hàm truy cập. |
| **class invariant** (bất biến lớp) | Điều kiện phải đúng đối với đối tượng ở các trạng thái quan sát được qua giao diện công khai. | Số lượng không âm được bảo đảm bởi constructor và hàm thành viên. |
| **const member function** (hàm thành viên hằng) | Hàm thành viên đánh dấu `const`, cam kết không thay đổi trạng thái quan sát được của đối tượng. | `int size() const;` |
| **constructor** (hàm tạo) | Hàm đặc biệt khởi tạo đối tượng khi tạo, thường thiết lập bất biến ban đầu. | `Counter(int start) : value(start) {}` |
| **destructor** (hàm hủy) | Hàm đặc biệt chạy khi đối tượng kết thúc vòng đời, dùng để kết thúc trách nhiệm tài nguyên nếu lớp tự quản lý. | `~FileOwner();` |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu cho câu về `std::vector` và tham chiếu:** Nếu giữ `int& first = values[0]` rồi thêm phần tử, không thể mặc định `first` vẫn hợp lệ. Việc thêm có thể làm vector cấp phát vùng nhớ mới; khi đó tham chiếu và iterator cũ bị mất hiệu lực. Vì vậy đáp án đúng là phương án nhấn mạnh phải kiểm tra quy tắc invalidation, không phải phương án cho rằng mọi `push_back` đều giữ tham chiếu.

**Mẫu cho câu về thiết kế hàm:** Với hàm chỉ đọc `std::string`, tham số `const std::string&` tránh bản sao và ngăn sửa chuỗi qua tham số. Truyền tham trị vẫn đúng về mặt cú pháp nhưng có thể tạo bản sao; tham chiếu không const cho phép sửa; con trỏ thêm trạng thái null không cần thiết nếu đối số bắt buộc.

**Mẫu cho câu về lớp:** Một hàm `size() const` có thể báo kích thước mà không đổi đối tượng. Nếu hàm sửa thành viên dữ liệu thì khai báo `const` không phù hợp; nếu muốn bảo vệ bất biến, nên cho constructor và hàm công khai kiểm soát mọi thay đổi thay vì để dữ liệu `public`.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- `break` kết thúc vòng lặp hoặc nhánh `switch` gần nhất; `continue` bỏ phần còn lại của lượt lặp hiện tại và chuyển sang lượt kế tiếp. Dùng nhầm có thể làm bỏ luôn toàn bộ vòng lặp.
- `for` không mặc nhiên tốt hơn `while`: chọn theo cách diễn đạt bài toán. Range-based `for` tiện khi chỉ cần duyệt phần tử, nhưng không thay thế mọi thao tác cần chỉ số.
- Tham trị tạo bản sao; tham chiếu là bí danh. Tham chiếu không đồng nghĩa với quyền sở hữu và không tự kéo dài vòng đời đối tượng.
- Con trỏ có thể null hoặc đổi địa chỉ; tham chiếu phải gắn với đối tượng hợp lệ khi khởi tạo. Cả hai đều có thể treo nếu đối tượng đích đã hết vòng đời.
- Chỉ số hợp lệ của dãy bắt đầu từ `0`; điều kiện `i <= size()` thường cho phép truy cập vượt cuối. Dùng API kiểm tra biên khi phù hợp, nhưng vẫn phải thiết kế đúng logic.
- `std::array` có kích thước cố định; `std::vector` có thể đổi kích thước. `vector` có thể làm iterator, con trỏ và tham chiếu mất hiệu lực khi thay đổi dung lượng.
- `public` cho phép mã bên ngoài sửa trực tiếp trạng thái; `private` giúp lớp duy trì bất biến. `struct` và `class` khác mặc định quyền truy cập, còn khả năng biểu đạt cơ bản tương tự.
- Destructor không phải lời giải thay cho thiết kế sở hữu rõ ràng. Cấp phát thô bằng `new`/`delete` dễ gây rò rỉ hoặc hủy sai; ưu tiên kiểu quản lý tài nguyên phù hợp.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Cấu trúc nào phù hợp nhất khi cần chọn một thao tác trong một số trường hợp dựa trên giá trị rời rạc của cùng một biểu thức?

A. `switch`  
B. `while`  
C. Range-based `for`  
D. `continue`  

**Đáp án:** A. **Giải thích:** `switch` biểu diễn lựa chọn theo các nhánh giá trị. `while` lặp theo điều kiện, range-based `for` duyệt phần tử, còn `continue` chỉ điều khiển lượt lặp hiện tại.

### Câu 2

Đúng hay sai: `continue` kết thúc hẳn vòng lặp gần nhất giống như `break`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `continue` bỏ phần còn lại của lượt hiện tại rồi tiếp tục vòng lặp; `break` mới thoát vòng lặp.

### Câu 3

Một hàm chỉ cần đọc chuỗi lớn và không sửa nó. Kiểu tham số nào thường biểu đạt ý định tốt, tránh bản sao không cần thiết?

A. `std::string` truyền tham trị  
B. `std::string*` không kiểm tra  
C. `const std::string&`  
D. `std::string&` không const  

**Đáp án:** C. **Giải thích:** Tham chiếu hằng cho phép đọc mà không sao chép chuỗi và không sửa qua tham số. Tham trị tạo bản sao; con trỏ có thể null; tham chiếu không const cho phép sửa.

### Câu 4

(chọn nhiều) Thành phần nào có thể thuộc giao diện và thiết kế một hàm C++?

A. Danh sách tham số  
B. Kiểu giá trị trả về  
C. Phạm vi tên của hàm  
D. Overload với danh sách tham số khác nhau  

**Đáp án:** A, B, C, D. **Giải thích:** Giao diện hàm gồm kiểu trả về và tham số; tên được tra cứu trong phạm vi nhất định; overload cho phép cùng tên với danh sách tham số khác nhau.

### Câu 5

Giả sử một chương trình cần lưu số lượng phần tử thay đổi trong lúc chạy. Nên chọn gì làm lựa chọn chuẩn thông thường?

A. Mảng tích hợp có kích thước cố định  
B. `std::array` với kích thước biên dịch cố định  
C. Một tham chiếu đến phần tử đầu tiên  
D. `std::vector`  

**Đáp án:** D. **Giải thích:** `std::vector` phù hợp với kích thước động. Mảng tích hợp và `std::array` có kích thước cố định; tham chiếu không phải container.

### Câu 6

Đúng hay sai: Sau khi thêm phần tử vào `std::vector`, mọi tham chiếu và iterator đã lấy trước đó chắc chắn vẫn hợp lệ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nếu thao tác làm vector cấp phát lại, tham chiếu và iterator cũ mất hiệu lực. Không thể khẳng định chúng luôn hợp lệ.

### Câu 7

Đoạn kiểm tra nào bảo đảm chỉ truy cập chỉ số `i` khi `i` nhỏ hơn số phần tử của vector `values`?

A. `if (i <= values.size())`  
B. `if (i < values.size())`  
C. `if (i >= values.size())`  
D. `if (values.empty())`  

**Đáp án:** B. **Giải thích:** Chỉ số hợp lệ nhỏ hơn `size()`. Dùng `<=` cho phép trường hợp `i == size()`, vốn nằm ngoài dãy.

### Câu 8

Giả sử một hàm nhận `int* p`, và `p` có thể bằng `nullptr`. Điều gì cần làm trước khi giải tham chiếu bằng `*p`?

A. Tăng `p` lên một đơn vị  
B. Ép `p` sang tham chiếu  
C. Kiểm tra `p` khác `nullptr` và bảo đảm đối tượng còn sống  
D. Gọi destructor của đối tượng đích  

**Đáp án:** C. **Giải thích:** Dereference chỉ hợp lệ khi con trỏ trỏ tới đối tượng còn sống. Tăng con trỏ không xác thực địa chỉ; ép kiểu không tạo đối tượng; tự gọi destructor không phải kiểm tra hợp lệ.

### Câu 9

(chọn nhiều) Phát biểu nào đúng về tham chiếu trong C++?

A. Là bí danh gắn với một đối tượng khi khởi tạo  
B. Có thể đặt thành `nullptr` như con trỏ  
C. Luôn sở hữu đối tượng mà nó tham chiếu  
D. Có thể treo nếu đối tượng đích hết vòng đời  

**Đáp án:** A, D. **Giải thích:** Tham chiếu là bí danh và không sở hữu tự động. Nó không có trạng thái null như con trỏ, nhưng vẫn nguy hiểm nếu dùng sau khi đối tượng đích đã hết vòng đời.

### Câu 10

Điều nào mô tả đúng nhất vai trò của constructor trong lớp?

A. Lặp qua mọi phần tử của container  
B. Khởi tạo đối tượng và thiết lập trạng thái ban đầu  
C. Chỉ in dữ liệu của đối tượng  
D. Xóa mọi đối tượng cùng kiểu trong chương trình  

**Đáp án:** B. **Giải thích:** Constructor chạy khi tạo đối tượng và thường thiết lập bất biến ban đầu. Các lựa chọn khác không phải trách nhiệm chung của constructor.

### Câu 11

Đúng hay sai: Hàm thành viên khai báo `const` có thể sửa tùy ý các thành viên dữ liệu thông thường của đối tượng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hàm thành viên `const` cam kết không thay đổi trạng thái quan sát được của đối tượng; vì vậy không thể tùy ý sửa thành viên thông thường.

### Câu 12

Vì sao nên đóng gói dữ liệu lớp trong `private` và cung cấp thao tác công khai có kiểm soát?

A. Để mọi hàm bên ngoài có thể thay đổi dữ liệu nhanh hơn  
B. Để không cần constructor hoặc quy tắc trạng thái  
C. Để bảo vệ bất biến lớp và kiểm soát cách trạng thái thay đổi  
D. Để biến lớp thành container chuẩn  

**Đáp án:** C. **Giải thích:** Đóng gói giữ quy tắc của đối tượng tại lớp và ngăn mã bên ngoài tạo trạng thái không hợp lệ. Nó không biến lớp thành container hay loại bỏ nhu cầu khởi tạo.

### Câu 13

Nêu khác biệt thực dụng giữa `std::array` và `std::vector` khi chọn nơi chứa một dãy số.

**Đáp án:** `std::array` có kích thước cố định và là container chuẩn. `std::vector` cho phép kích thước thay đổi trong lúc chạy; thao tác làm thay đổi dung lượng có thể làm mất hiệu lực tham chiếu hoặc iterator.

### Câu 14

Nêu hai lỗi con trỏ thường gặp và một cách phòng tránh phù hợp cho mỗi lỗi.

**Đáp án:** Dereference con trỏ null có thể được phòng bằng kiểm tra trước khi truy cập. Dùng con trỏ treo có thể được phòng bằng cách làm rõ vòng đời và quyền sở hữu, tránh giữ địa chỉ sau khi đối tượng đã bị hủy.

### Câu 15

Vì sao nên tránh cấp phát thô bằng `new` khi không cần, và nên cân nhắc điều gì thay thế?

**Đáp án:** Cấp phát thô buộc lập trình viên tự phối hợp giải phóng, dễ gây rò rỉ hoặc truy cập sai vòng đời. Nên ưu tiên đối tượng tự động, container chuẩn hoặc kiểu quản lý tài nguyên như con trỏ thông minh khi cần sở hữu động.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Chọn rẽ nhánh và vòng lặp theo dạng quyết định, điều kiện và cách duyệt; kiểm tra rõ trường hợp biên.
- Thiết kế hàm theo trách nhiệm; chọn tham trị, tham chiếu hoặc tham chiếu hằng theo nhu cầu sửa đổi và chi phí sao chép.
- Chọn mảng cố định, `std::array` hoặc `std::vector` theo yêu cầu kích thước; luôn xem xét biên và invalidation.
- Con trỏ biểu diễn địa chỉ và có thể null; tham chiếu là bí danh, nhưng cả hai không tự bảo đảm vòng đời đối tượng.
- Quyền sở hữu rõ ràng giúp tránh rò rỉ, con trỏ treo và hủy sai tài nguyên.
- Lớp kết hợp dữ liệu với hành vi, giữ bất biến bằng đóng gói, constructor và hàm thành viên phù hợp.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Xây dựng một ứng dụng C++ nhiều tệp có kiểm thử, xử lý lỗi và tài liệu build).

Tiếp theo, học [RAII và quản lý tài nguyên tự động](../05-quan-ly-tai-nguyen-stl-va-build/01-raii-va-quan-ly-tai-nguyen-tu-dong.md) để gắn vòng đời tài nguyên với vòng đời đối tượng và giảm trách nhiệm quản lý thủ công.
