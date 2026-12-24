---
id: "cpp--10"
title: "Ôn tập: Công cụ và chương trình đầu tiên"
description: "Sau bài này, người học giải thích được vai trò của editor, compiler, IDE và terminal, đồng thời đọc, biên dịch và kiểm tra cấu trúc chương trình C++ nhỏ."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "cong-cu", "terminal"]
objectives:
  - "Giải thích vai trò của editor, compiler, IDE và terminal trong quy trình làm chương trình."
  - "Phân biệt tệp mã nguồn với tệp thực thi và nhận biết phần mở rộng thường gặp."
  - "Liệt kê và vận dụng các thao tác terminal cơ bản để biên dịch, chạy và sửa chương trình."
  - "Nhận diện các thành phần cú pháp chính của chương trình C++ tối giản."
prerequisites:
  - "Cấu trúc chương trình đầu tiên và quy tắc cú pháp"
assessment: true
---

# Ôn tập: Công cụ và chương trình đầu tiên
> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại quy trình từ soạn mã nguồn đến biên dịch và chạy chương trình, cùng những thuật ngữ và quy tắc cú pháp đầu tiên. Nắm được vai trò từng công cụ giúp bạn tìm lỗi đúng chỗ thay vì nhầm lẫn giữa mã, lệnh build và chương trình đang chạy.

## 1. Tổng quan

Trong Module 2, bạn làm quen với môi trường cần thiết để viết một chương trình: trình soạn thảo, trình biên dịch, IDE và terminal. Bạn cũng theo dõi đường đi của mã nguồn từ một tệp văn bản đến tệp thực thi, rồi xem cấu trúc của chương trình đầu tiên và các dấu câu quan trọng.

Đây là bài ôn tập cuối module. Mục tiêu không phải ghi nhớ một editor hay một lệnh duy nhất, mà là hiểu mỗi công cụ giải quyết việc gì và biết xác định bước nào có vấn đề. Chẳng hạn, nếu chương trình không biên dịch được thì cần xem thông báo compiler và mã nguồn; nếu tệp thực thi không chạy thì cần kiểm tra tên tệp, vị trí và cách gọi lệnh.

Các ví dụ đầu module có thể dùng C để minh họa quy trình. Khóa học hiện tại là C++, nên phần mã dưới đây dùng cú pháp C++ hiện đại cơ bản. Cả hai ngôn ngữ đều có mã nguồn dạng văn bản thuần, compiler và chương trình bắt đầu thực thi từ `main`, nhưng thư viện nhập xuất và chi tiết cú pháp khác nhau.

## 2. Mục tiêu học tập

- [ ] Giải thích được editor, compiler, IDE và terminal khác nhau ở vai trò nào.
- [ ] Phân biệt được tệp nguồn với tệp thực thi và nêu được phần mở rộng thường gặp trên Windows.
- [ ] Đọc, sửa và vận dụng được lệnh liệt kê, biên dịch, chạy tệp trong terminal.
- [ ] Nhận diện được `#include`, `main`, ngoặc nhọn, dấu chấm phẩy và giá trị trả về trong chương trình nhỏ.

## 3. Kiến thức cần chuẩn bị

Ôn lại các bài trong module:

- [Chuẩn bị editor và trình biên dịch cho dự án C++](./01-chuan-bi-editor-va-trinh-bien-dich-cho-du-an-c.md)
- [Compiler, IDE và thao tác terminal cơ bản](./02-compiler-ide-va-thao-tac-terminal-co-ban.md)
- [Tệp nguồn, tệp thực thi và lệnh biên dịch từ terminal](./03-tep-nguon-tep-thuc-thi-va-lenh-bien-dich-tu-terminal.md)
- [Cấu trúc chương trình đầu tiên và quy tắc cú pháp](./05-cau-truc-chuong-trinh-dau-tien-va-quy-tac-cu-phap.md)

Bài trước giúp bạn nhớ hình dạng chương trình tối giản. Khi làm câu hỏi, hãy phân biệt cú pháp trong tệp C++ với các lệnh chạy ở terminal: `#include` nằm trong mã nguồn, còn `g++ ...` là lệnh gọi compiler.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Editor và mã nguồn"] --> B["Compiler"]
    B --> C["Tệp thực thi"]
    C --> D["Terminal chạy chương trình"]
    E["IDE tích hợp công cụ"] --> A
    E --> B
    E --> D
    F["Cấu trúc main và cú pháp"] --> A
```

Editor tạo và lưu nội dung mã dưới dạng văn bản thuần để compiler có thể đọc. Compiler kiểm tra và chuyển mã nguồn thành chương trình thực thi phù hợp với nền tảng đích.

Terminal nhận lệnh để liệt kê tệp, gọi compiler hoặc chạy tệp thực thi. IDE gộp editor, compiler và các công cụ hỗ trợ như gỡ lỗi vào một môi trường làm việc.

Mã nguồn phải tuân theo cú pháp của ngôn ngữ. Trong chương trình tối giản, `main` là điểm bắt đầu, ngoặc nhọn khoanh vùng thân hàm và dấu chấm phẩy kết thúc câu lệnh.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **editor** (trình soạn thảo) | Công cụ tạo và sửa mã nguồn. Với chương trình, nội dung cần được lưu thành văn bản thuần để compiler đọc được. | Notepad có thể sửa tệp `.cpp`; editor có tô màu cú pháp cũng được nếu lưu văn bản thuần. |
| **plain text** (văn bản thuần) | Văn bản lưu các ký tự nội dung, không nhúng định dạng tài liệu phức tạp vào mã. | Tệp `main.cpp` chứa ký tự `int main()` và các câu lệnh. |
| **compiler** (trình biên dịch) | Phần mềm dịch mã nguồn thành dạng có thể thực thi trên một nền tảng, đồng thời báo lỗi khi mã không hợp lệ. | `g++ main.cpp -o main` yêu cầu compiler C++ tạo chương trình tên `main`. |
| **IDE** (môi trường phát triển tích hợp) | Môi trường kết hợp trình biên tập mã, trình biên dịch và các công cụ phát triển khác. | Visual Studio hỗ trợ C/C++ và gỡ lỗi; Eclipse hỗ trợ nhiều ngôn ngữ; Code::Blocks là IDE nhẹ cho C/C++. |
| **terminal** (cửa sổ dòng lệnh) | Giao diện nhận lệnh dạng văn bản để thao tác với máy tính và chương trình. | Gõ `ls` để xem các mục trong thư mục trên môi trường hỗ trợ lệnh này. |
| **source file** (tệp mã nguồn) | Tệp văn bản chứa mã do người lập trình viết. Phần mở rộng thường gợi ngôn ngữ nhưng không tự nó biến nội dung thành chương trình chạy được. | C thường dùng `.c`; C++ thường dùng `.cpp`. |
| **executable** (tệp thực thi) | Tệp được tạo sau khi biên dịch và có thể được hệ điều hành nạp để chạy. Tên và phần mở rộng phụ thuộc hệ điều hành, cấu hình build. | Trên Windows thường thấy `.exe`; trên nhiều hệ thống Unix, tệp thực thi không cần đuôi `.exe`. |
| **low-level** (cấp thấp) | Mô tả ngôn ngữ cho phép kiểm soát gần phần cứng và tài nguyên máy tính hơn một số ngôn ngữ trừu tượng cao. | C/C++ thường dùng trong hệ thống hoặc phần mềm nhúng cần kiểm soát tài nguyên. |
| **efficient** (hiệu quả) | Khả năng tạo chương trình đáp ứng yêu cầu với cách dùng tài nguyên phù hợp; hiệu quả thực tế phụ thuộc thuật toán, compiler, dữ liệu và phần cứng. | C/C++ có thể được biên dịch thành mã máy, nhưng điều đó không bảo đảm mọi chương trình tự động nhanh. |
| **standard output** (đầu ra chuẩn) | Luồng đầu ra thông thường mà chương trình dùng để hiển thị thông tin trong terminal hoặc môi trường gọi chương trình. | `std::cout` in một dòng thông báo. |
| **`main` function** (hàm `main`) | Hàm bắt đầu quá trình thực thi của chương trình C++ thông thường. | `int main() { return 0; }` |
| **statement** (câu lệnh) | Một đơn vị chỉ thị trong mã; nhiều câu lệnh C++ kết thúc bằng dấu chấm phẩy. | `return 0;` |
| **code block** (khối mã) | Nhóm câu lệnh nằm giữa cặp ngoặc nhọn khớp nhau. | Thân hàm `main` nằm giữa `{` và `}`. |

Các tên GNU Compiler và GCC thường được dùng để chỉ bộ công cụ biên dịch mã nguồn mở của GNU; với C++, compiler trong bộ này là `g++`. Công cụ này miễn phí và có thể cài trên nhiều hệ thống, nhưng thao tác cài đặt cụ thể tùy hệ điều hành. Visual Studio là IDE phổ biến có compiler tích hợp; Notepad là ví dụ editor đơn giản, không phải compiler.

Với một số thao tác terminal thường gặp, `ls` liệt kê mục trong thư mục ở môi trường Unix-like. Lệnh chạy thường có dạng `./ten_chuong_trinh` ở các môi trường đó. `vi ten_tep.cpp` mở editor `vi` để sửa tệp. Lệnh biên dịch C trong ví dụ nhập môn có dạng `gcc ten_tep.c -o ten_thuc_thi`; với C++ thường dùng `g++ ten_tep.cpp -o ten_thuc_thi`. Cú pháp và khả năng có sẵn của lệnh phụ thuộc môi trường terminal.

Ví dụ chương trình C++ tối giản:

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, world!\n";
    return 0;
}
```

`#include <iostream>` cho phép dùng các thành phần nhập xuất chuẩn như `std::cout`. `main` là nơi chương trình bắt đầu. `return 0;` báo kết thúc thành công theo quy ước thông dụng. Mỗi dấu `{` phải được ghép với `}`, còn câu lệnh `std::cout` và `return` đều kết thúc bằng `;`.

> [!NOTE] Hiệu chỉnh
> Một số mô tả nhập môn lấy C làm ví dụ. Ở đây đã chuyển sang C++: dùng `.cpp`, `g++` và `<iostream>`/`std::cout`; `.c`, `gcc` và `<stdio.h>`/`printf` thuộc ví dụ C. Phần mở rộng tệp thực thi và lệnh terminal cũng phụ thuộc hệ điều hành, nên `.exe` không phải quy tắc chung cho mọi nền tảng.

## 6. Ví dụ minh họa

### Ví dụ 1: Tìm đúng công cụ

Giả sử bạn viết chương trình trong Notepad, sau đó gọi `g++` từ terminal. Notepad làm nhiệm vụ sửa và lưu văn bản; `g++` làm nhiệm vụ biên dịch; terminal nhận lệnh và hiển thị kết quả hoặc thông báo lỗi. Nếu chỉ lưu `main.cpp` mà chưa biên dịch, bạn mới có tệp nguồn, chưa có tệp thực thi được tạo từ lần build đó.

Không chọn “Notepad biên dịch mã” vì editor không tự chuyển mã thành chương trình. Cũng không chọn “terminal chứa mã nguồn” vì terminal chủ yếu là nơi nhập lệnh; mã nằm trong tệp được editor lưu.

### Ví dụ 2: Đọc đường đi của tệp

Giả sử tệp `hello.cpp` nằm trong thư mục hiện tại trên hệ thống có `g++`. Có thể liệt kê tệp bằng `ls`, biên dịch bằng `g++ hello.cpp -o hello`, rồi chạy bằng `./hello`. Sau khi biên dịch, `hello.cpp` vẫn là mã nguồn; `hello` là tên đầu ra được yêu cầu. Trên Windows, đầu ra thường có thể mang tên `hello.exe` và cách gọi phụ thuộc terminal.

Phương án cho rằng `ls` biên dịch là nhầm vai trò: lệnh đó liệt kê. Phương án cho rằng `./hello.cpp` chạy chương trình cũng nhầm tệp nguồn với tệp thực thi.

### Ví dụ 3: Kiểm tra cú pháp

Xét đoạn mã:

```cpp
#include <iostream>

int main() {
    std::cout << "Xin chao\n";
    return 0;
}
```

Đường dẫn thực thi bắt đầu ở `main`; `#include` chuẩn bị khai báo cần thiết để dùng `std::cout`. Dấu ngoặc nhọn bao quanh thân hàm, còn dấu chấm phẩy kết thúc từng câu lệnh. Nếu bỏ dấu `;` sau dòng xuất, compiler thường báo lỗi cú pháp. Không nên nhầm `#include` là một lời gọi hàm hay nhầm `return 0;` với lệnh terminal.

## 7. Những lỗi thường gặp

- **Editor và compiler:** editor sửa tệp; compiler dịch mã. Một IDE có thể chứa hoặc kết nối cả hai, nhưng vai trò vẫn khác nhau.
- **Mã nguồn và tệp thực thi:** mã nguồn là văn bản con người chỉnh sửa; tệp thực thi là đầu ra build. Đổi tên tệp `.cpp` thành `.exe` không thay thế bước biên dịch.
- **Terminal và IDE:** terminal là giao diện dòng lệnh. IDE là môi trường tích hợp nhiều công cụ; IDE có thể cung cấp cửa sổ terminal nhưng không đồng nghĩa với terminal.
- **C và C++:** `.c`, `gcc`, `<stdio.h>`/`printf` là bộ ví dụ C; `.cpp`, `g++`, `<iostream>`/`std::cout` phù hợp ví dụ C++ ở đây.
- **Phần mở rộng và hệ điều hành:** `.exe` phổ biến trên Windows, nhưng không phải hậu tố bắt buộc trên mọi hệ điều hành. Lệnh chạy cũng có thể khác giữa shell.
- **Ký tự dấu câu:** thiếu `;` có thể làm câu lệnh sai; thiếu hoặc thừa `{}` có thể làm khối mã không khớp; dấu ngoặc kép quanh chuỗi phải đóng đúng.
- **Hiệu năng và ngôn ngữ:** C/C++ cho phép tạo chương trình hiệu quả và kiểm soát tài nguyên, nhưng hiệu năng còn tùy cách viết, thuật toán, cấu hình biên dịch, dữ liệu và phần cứng.

## 8. Câu hỏi ôn tập

### Câu 1

Vai trò chính của editor trong quy trình làm chương trình là gì?

A. Chỉnh sửa và lưu mã nguồn thành tệp văn bản.  
B. Chuyển mã nguồn thành mã máy.  
C. Nạp chương trình để CPU bắt đầu chạy.  
D. Tự động sửa mọi lỗi logic trong chương trình.  

**Đáp án:** A. **Giải thích:** Editor dùng để soạn và sửa nội dung tệp. Compiler biên dịch; hệ điều hành nạp tệp thực thi; không công cụ nào tự bảo đảm loại bỏ mọi lỗi logic.

### Câu 2

Điều kiện nào phù hợp để compiler xử lý mã nguồn C++?

A. Mã phải được viết trong một IDE trả phí.  
B. Nội dung mã được lưu trong tệp văn bản thuần.  
C. Mã phải được lưu thành ảnh chụp màn hình.  
D. Tên tệp phải kết thúc bằng `.exe` trước khi biên dịch.  

**Đáp án:** B. **Giải thích:** Compiler đọc mã nguồn dạng văn bản. IDE trả phí không bắt buộc; ảnh không phải mã nguồn; `.exe` thường là đầu ra trên Windows chứ không phải điều kiện đầu vào.

### Câu 3

Đâu là mô tả đúng về compiler?

A. Một trình soạn thảo chỉ tô màu từ khóa.  
B. Một giao diện để nhập lệnh hệ điều hành.  
C. Phần mềm chuyển mã nguồn thành dạng có thể thực thi.  
D. Một thư mục chứa các tệp dự án.  

**Đáp án:** C. **Giải thích:** Compiler dịch mã nguồn và báo lỗi biên dịch nếu có vấn đề. Các lựa chọn khác lần lượt mô tả editor, terminal và thư mục.

### Câu 4

Đâu là mô tả đúng nhất về IDE?

A. Một phần mở rộng dành riêng cho tệp C++.  
B. Một lệnh chỉ dùng để chạy chương trình.  
C. Một trình biên dịch không có giao diện hay công cụ khác.  
D. Môi trường tích hợp editor, compiler và công cụ phát triển.  

**Đáp án:** D. **Giải thích:** IDE kết hợp nhiều công cụ trong một môi trường. Nó không phải phần mở rộng, lệnh chạy đơn lẻ hay chỉ một compiler.

### Câu 5

Đúng hay sai: Terminal là giao diện dòng lệnh có thể nhận lệnh biên dịch và chạy chương trình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Terminal nhận lệnh văn bản để thao tác với hệ thống và gọi công cụ như compiler hoặc chương trình.

### Câu 6

Chọn các phát biểu đúng về mã nguồn và tệp thực thi (chọn nhiều).

A. Tệp `.cpp` thường là tệp mã nguồn C++.  
B. Tệp `.exe` là hậu tố thường gặp cho chương trình thực thi trên Windows.  
C. Đổi tên tệp văn bản thành `.exe` tương đương với biên dịch.  
D. Một tệp thực thi có thể không mang đuôi `.exe` trên hệ điều hành khác.  

**Đáp án:** A, B, D. **Giải thích:** `.cpp` thường biểu thị mã nguồn C++; Windows thường dùng `.exe`; nhiều hệ Unix không yêu cầu hậu tố này. Đổi tên không tạo mã máy.

### Câu 7

Trên môi trường terminal Unix-like, lệnh nào thường liệt kê các mục trong thư mục hiện tại?

A. `g++`  
B. `ls`  
C. `vi`  
D. `return`  

**Đáp án:** B. **Giải thích:** `ls` liệt kê nội dung thư mục. `g++` là compiler C++, `vi` là editor dòng lệnh, còn `return` là từ khóa trong mã.

### Câu 8

Giả sử bạn đang ở thư mục chứa `app.cpp` và có compiler C++ `g++`. Lệnh nào yêu cầu biên dịch tệp và đặt tên đầu ra là `app`?

A. `ls app.cpp -o app`  
B. `./app.cpp app`  
C. `g++ app.cpp -o app`  
D. `vi app -o app.cpp`  

**Đáp án:** C. **Giải thích:** `g++` gọi compiler, `app.cpp` là đầu vào và `-o app` đặt tên đầu ra. Các lệnh còn lại không phải lệnh biên dịch đúng.

### Câu 9

Giả sử chương trình đã biên dịch thành `app` trong thư mục hiện tại trên môi trường Unix-like. Lệnh nào thường chạy chương trình đó?

A. `./app`  
B. `ls app`  
C. `vi app`  
D. `g++ ./app`  

**Đáp án:** A. **Giải thích:** `./app` chỉ tệp `app` trong thư mục hiện tại để chạy. `ls` liệt kê, `vi` mở sửa tệp, còn gọi compiler trên tệp thực thi không phải cách chạy.

### Câu 10

Đúng hay sai: Trong chương trình C++ thông thường, `main` là điểm bắt đầu thực thi và thân hàm được đặt trong cặp ngoặc nhọn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hệ thống bắt đầu thực thi chương trình thông thường tại `main`; `{}` xác định khối thân hàm.

### Câu 11

Trong C++, dấu chấm phẩy thường có tác dụng nào?

A. Đánh dấu bắt đầu một tệp nguồn.  
B. Đóng mọi chuỗi ký tự.  
C. Kết thúc một câu lệnh.  
D. Khởi chạy compiler từ trong mã.  

**Đáp án:** C. **Giải thích:** Nhiều câu lệnh C++ kết thúc bằng `;`. Dấu này không thay thế dấu ngoặc kép, không mở tệp và không gọi compiler.

### Câu 12

Trong chương trình C++ dùng `std::cout`, header tiêu chuẩn nào thường được include để khai báo chức năng nhập xuất luồng?

A. `<stdio.h>`  
B. `<iostream>`  
C. `<terminal>`  
D. `<compiler>`  

**Đáp án:** B. **Giải thích:** `<iostream>` cung cấp các thành phần luồng như `std::cout`. `<stdio.h>` thuộc phong cách thư viện C; hai tên còn lại không phải header chuẩn tương ứng.

### Câu 13

Đúng hay sai: Vì C++ có thể biên dịch thành mã máy và dùng trong chương trình hiệu năng cao, mọi chương trình C++ đều tự động nhanh hơn chương trình viết bằng ngôn ngữ khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả năng biên dịch và kiểm soát tài nguyên hỗ trợ hiệu năng, nhưng tốc độ còn phụ thuộc thuật toán, cách viết, compiler, dữ liệu và phần cứng.

### Câu 14

Nêu ngắn gọn đường đi từ mã C++ đến lúc chương trình chạy.

**Đáp án:** Người lập trình soạn và lưu mã trong tệp nguồn, compiler dịch tệp thành chương trình thực thi, rồi hệ điều hành chạy tệp đó khi được gọi, chẳng hạn từ terminal.

## 9. Tóm tắt kiến thức

- Editor tạo và sửa mã; mã cần được lưu dưới dạng văn bản thuần để compiler đọc.
- Compiler dịch mã nguồn thành chương trình thực thi và báo lỗi biên dịch.
- IDE tích hợp editor, compiler và công cụ phát triển; terminal nhận lệnh để thao tác với công cụ và chương trình.
- Tệp nguồn C++ thường dùng `.cpp`; trên Windows, tệp thực thi thường có `.exe`, nhưng quy ước khác tùy nền tảng.
- `ls`, `vi`, `g++ ... -o ...` và `./ten_chuong_trinh` lần lượt minh họa liệt kê, sửa, biên dịch và chạy trên môi trường Unix-like.
- `main` là điểm bắt đầu thông thường; `{}` bao khối mã, `;` kết thúc câu lệnh và `return 0;` biểu thị kết thúc thành công.
- C/C++ có thể phục vụ phần mềm hệ thống và ứng dụng hiệu năng cao, nhưng hiệu quả thực tế không chỉ do ngôn ngữ quyết định.

## 10. Bài học tiếp theo

Tiếp tục với [Đọc chương trình tính diện tích và chuyển ví dụ sang C++](../03-cau-truc-du-lieu-va-bieu-thuc/01-doc-chuong-trinh-tinh-dien-tich-va-chuyen-vi-du.md) để bắt đầu đọc dữ liệu, biểu thức và cách biến một bài toán nhỏ thành mã C++.
