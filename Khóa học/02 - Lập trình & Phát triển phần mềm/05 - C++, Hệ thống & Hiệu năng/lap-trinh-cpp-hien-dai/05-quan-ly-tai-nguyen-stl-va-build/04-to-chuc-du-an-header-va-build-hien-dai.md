---
id: "cpp--26"
title: "Tổ chức dự án, header và build hiện đại"
description: "Bạn sẽ biết cách chia dự án C++ thành header và source, tổ chức namespace, cấu hình CMake và chọn chế độ build phù hợp."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "cmake", "build"]
objectives:
  - "Giải thích vai trò của header, source và quy tắc ODR trong dự án nhiều tệp."
  - "So sánh include guard với pragma once và vận dụng namespace để tránh xung đột tên."
  - "Viết cấu hình CMake tối thiểu, khai báo target, chuẩn C++ và liên kết nhiều tệp."
  - "Phân biệt build debug và release, bật cảnh báo và sanitizer cơ bản."
prerequisites:
  - "Template và generic programming"
assessment: true
---

# Tổ chức dự án, header và build hiện đại

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chia chương trình C++ thành các tệp có trách nhiệm rõ ràng và để hệ thống build ghép chúng thành ứng dụng. Cách tổ chức tốt giúp giảm lỗi liên kết, dễ bảo trì và kiểm tra lỗi sớm.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chương trình nhỏ có thể nằm trong một tệp, nhưng khi có nhiều chức năng, một tệp duy nhất nhanh chóng khó đọc và khó sửa. C++ cho phép đặt giao diện mà các phần khác cần biết trong header, còn phần cài đặt thường nằm trong source. Trình biên dịch xử lý các tệp nguồn rồi linker kết hợp các phần đã biên dịch thành chương trình. Bài này nối kiến thức template với cách tổ chức một dự án thực tế; bài kế tiếp sẽ tập trung kiểm thử và gỡ lỗi.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của header, source và quy tắc ODR trong dự án nhiều tệp.
- [ ] So sánh include guard với pragma once và vận dụng namespace để tránh xung đột tên.
- [ ] Viết cấu hình CMake tối thiểu, khai báo target, chuẩn C++ và liên kết nhiều tệp.
- [ ] Phân biệt build debug và release, bật cảnh báo và sanitizer cơ bản.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Template và generic programming](./03-template-va-generic-programming.md). Cần nhớ khai báo cho biết một hàm hoặc kiểu được dùng ra sao; định nghĩa cung cấp nội dung cụ thể. Cũng nên nhớ template thường cần phần định nghĩa ở nơi trình biên dịch nhìn thấy khi khởi tạo.

## 4. Thử đoán trước

1. Nếu hai tệp `.cpp` đều định nghĩa cùng một hàm có liên kết ngoài, chuyện gì có thể xảy ra?
2. Header có nên chứa toàn bộ thân mọi hàm hay không?
3. Vì sao lệnh build cần biết một chương trình gồm những tệp nào?

## 5. Kiến thức cốt lõi

### 5.1. Header và source

**Header** (tệp tiêu đề, thường có đuôi `.h` hoặc `.hpp`) công bố giao diện: khai báo hàm, lớp, hằng và kiểu mà nơi khác cần dùng. **Source file** (tệp nguồn, thường `.cpp`) chứa định nghĩa hàm và chi tiết triển khai. Một tệp `.cpp` thường include header tương ứng để trình biên dịch kiểm tra phần định nghĩa khớp khai báo.

Ví dụ, `math_utils.hpp` có thể khai báo `int square(int value);`, còn `math_utils.cpp` định nghĩa hàm. `main.cpp` include header và gọi hàm. Header không được include một tệp `.cpp`; mỗi source cần được biên dịch riêng rồi liên kết.

### 5.2. Include guard, namespace và ODR

Header thường được include trực tiếp hoặc gián tiếp nhiều lần trong cùng một translation unit. **Include guard** (bảo vệ include) ngăn nội dung header bị xử lý lặp:

```cpp
#ifndef MATH_UTILS_HPP
#define MATH_UTILS_HPP

namespace course {
int square(int value);
}

#endif
```

`#pragma once` là chỉ thị được các compiler hiện đại hỗ trợ rộng rãi, giúp yêu cầu header chỉ được xử lý một lần. Include guard là cách chuẩn tiền xử lý truyền thống; pragma thường gọn hơn nhưng không thuộc chuẩn C++.

**Namespace** (không gian tên) gom các tên liên quan và hạn chế va chạm. Dùng `course::square(4)` làm rõ hàm thuộc nhóm nào. Tránh `using namespace` trong header vì nó làm tên trong namespace tràn vào mọi tệp include header đó.

**One Definition Rule** (ODR, quy tắc một định nghĩa) quy định một thực thể có liên kết ngoài thường chỉ được có một định nghĩa trong toàn chương trình. Khai báo hàm có thể xuất hiện ở nhiều translation unit qua header; nhưng định nghĩa hàm không `inline` lặp lại trong header có thể gây lỗi liên kết. Hàm `inline` và template có quy tắc cho phép định nghĩa xuất hiện trong nhiều translation unit với cùng nội dung theo điều kiện của chuẩn. ODR vi phạm đôi khi không được chẩn đoán trực tiếp, nên thiết kế tệp rõ ràng là quan trọng.

### 5.3. Nhiều tệp được build như thế nào

Mỗi `.cpp` được tiền xử lý, biên dịch thành object file rồi linker kết hợp các object file và thư viện. Header thường được đưa vào qua `#include`, không phải một đơn vị biên dịch riêng.

```mermaid
flowchart LR
A["main.cpp"] --> C["main.o"]
B["math_utils.cpp"] --> D["math_utils.o"]
C --> E["Linker"]
D --> E
E --> F["Ứng dụng"]
```

Với compiler gọi trực tiếp, có thể truyền cả `main.cpp` và `math_utils.cpp` trong cùng lệnh. Khi dự án lớn hơn, CMake mô tả target và quan hệ giữa các tệp, để generator tạo lệnh phù hợp với môi trường build.

### 5.4. CMake tối thiểu và target

**CMake** là hệ thống cấu hình build. `CMakeLists.txt` mô tả dự án, target, tệp nguồn và yêu cầu biên dịch; CMake có thể sinh cấu hình cho nhiều hệ thống build. **Target** là đơn vị được build, chẳng hạn executable hoặc library.

```cmake
cmake_minimum_required(VERSION 3.20)
project(CourseApp LANGUAGES CXX)

add_executable(course_app
    src/main.cpp
    src/math_utils.cpp
)

target_compile_features(course_app PRIVATE cxx_std_20)
```

`add_executable` tạo target ứng dụng và liệt kê các source cần biên dịch, nên linker nhận được định nghĩa từ cả hai tệp. `target_compile_features` yêu cầu tính năng của chuẩn C++20 cho target; có thể dùng `CXX_STANDARD` cùng các thuộc tính tương ứng nếu cần cách khai báo rõ hơn. Khai báo yêu cầu theo target giúp tránh cấu hình toàn cục vô tình ảnh hưởng target khác.

### 5.5. Debug, release và công cụ chẩn đoán

**Debug build** (bản build gỡ lỗi) thường giữ thông tin debug và ưu tiên việc kiểm tra, lần theo mã. **Release build** (bản build phát hành) thường bật tối ưu hóa để phục vụ sử dụng cuối; tối ưu hóa có thể làm bước chạy trong debugger khó theo sát dòng mã. CMake chọn cấu hình qua generator hoặc build tool; cách truyền cấu hình khác nhau giữa generator đơn cấu hình và đa cấu hình.

**Compiler warnings** (cảnh báo compiler) chỉ ra những mẫu mã đáng xem xét, như biến không dùng hoặc chuyển đổi kiểu đáng ngờ. Bật cảnh báo phù hợp với compiler, chẳng hạn `-Wall -Wextra` trên GCC/Clang hoặc `/W4` trên MSVC. Cảnh báo không thay thế kiểm thử và không phải mọi cảnh báo đều là lỗi.

**Sanitizer** (công cụ phát hiện lỗi lúc chạy) như AddressSanitizer có thể giúp tìm truy cập bộ nhớ sai trong khi chạy chương trình. Hỗ trợ và cờ phụ thuộc compiler, nền tảng và cấu hình; thường dùng trong build phát triển, không mặc định là cấu hình phát hành. CMake có thể đặt cờ compile và link trên target, nhưng nên xác minh compiler hỗ trợ trước khi bật.

| Thành phần | Vai trò | Ví dụ |
|---|---|---|
| Header | Công bố giao diện | `math_utils.hpp` |
| Source | Cài đặt định nghĩa | `math_utils.cpp` |
| Target | Đơn vị build | `course_app` |
| Linker | Ghép object và thư viện | Tạo executable |

## 6. Giải thích chi tiết

Header là hợp đồng giữa các tệp. Nếu `main.cpp` biết chữ ký của `square` qua header, nó có thể biên dịch lời gọi mà chưa cần thấy thân hàm. Sau đó linker cần tìm đúng định nghĩa trong object file được build từ `math_utils.cpp`. Thiếu source đó thường dẫn tới lỗi liên kết kiểu “undefined reference” hoặc thông báo tương đương.

Cấu trúc thư mục có thể phản ánh vai trò: `include/` chứa header công khai, `src/` chứa cài đặt, `tests/` chứa kiểm thử. Với dự án nhỏ, có thể giữ cấu trúc đơn giản; điều cốt lõi là mọi tệp thuộc target được khai báo rõ ràng. Khi target khác cần dùng library, hãy công bố include directory và dependency theo phạm vi target thay vì đặt cờ toàn cục tùy tiện.

> [!TIP] Giao diện rõ
> Đặt khai báo cần thiết trong header, giữ chi tiết nội bộ trong source. Khi sửa phần cài đặt mà giao diện không đổi, nơi gọi thường không cần biết chi tiết đó.

> [!WARNING] Định nghĩa trùng
> Đặt một hàm thông thường có liên kết ngoài trong header rồi include ở nhiều `.cpp` có thể tạo nhiều định nghĩa. Hãy chuyển thân hàm sang một `.cpp`, hoặc dùng `inline` khi định nghĩa trong header là lựa chọn phù hợp.

> [!NOTE] Template trong header
> Template thường được định nghĩa trong header vì compiler cần nhìn thấy thân template khi khởi tạo với kiểu cụ thể. Đây là lý do header có thể chứa định nghĩa, nhưng không đồng nghĩa mọi hàm đều nên đặt ở đó.

Tên macro include guard nên duy nhất trong dự án để không vô tình bỏ qua một header khác. `#pragma once` tiện dụng nhưng nếu cần khả năng tương thích với compiler rất cũ thì include guard là lựa chọn chuẩn. Với cả hai cách, header nên tự include những header cần cho khai báo của chính nó, thay vì phụ thuộc thứ tự include tình cờ.

CMake không biên dịch thay compiler. Quy trình thường là cấu hình thư mục build, rồi yêu cầu build một target. Tách thư mục build khỏi source giúp xóa hoặc đổi cấu hình build mà không làm lẫn file sinh ra với mã nguồn. Hãy đặt yêu cầu chuẩn, include path, thư viện và cảnh báo trên target liên quan để dependency dễ đọc.

Debug và release là cấu hình, không phải hai loại ngôn ngữ. Nên kiểm tra chương trình trong cấu hình phát triển, và cũng build cấu hình phát hành trước khi giao; tối ưu hóa có thể làm lộ vấn đề liên quan đến hành vi không xác định. Sanitizer tăng khả năng phát hiện một số lỗi trong lần chạy được instrument, nhưng không chứng minh chương trình không còn lỗi.

## 7. Ví dụ minh họa

Giả sử ta muốn viết ứng dụng tính bình phương và chia mã thành ba tệp.

Bước 1: tạo `include/math_utils.hpp` để công bố giao diện:

```cpp
#ifndef MATH_UTILS_HPP
#define MATH_UTILS_HPP

namespace course {
int square(int value);
}

#endif
```

Bước 2: tạo `src/math_utils.cpp` để định nghĩa hàm. Source include header của chính nó, nhờ vậy compiler kiểm tra khai báo có khớp định nghĩa:

```cpp
#include "math_utils.hpp"

namespace course {
int square(int value) {
    return value * value;
}
}
```

Bước 3: trong `src/main.cpp`, include header và gọi tên có namespace:

```cpp
#include <iostream>
#include "math_utils.hpp"

int main() {
    std::cout << course::square(5) << '\n';
}
```

Bước 4: khai báo target trong CMake và thêm include directory, vì header nằm trong `include`:

```cmake
cmake_minimum_required(VERSION 3.20)
project(CourseApp LANGUAGES CXX)

add_executable(course_app src/main.cpp src/math_utils.cpp)
target_include_directories(course_app PRIVATE include)
target_compile_features(course_app PRIVATE cxx_std_20)
```

Khi cấu hình và build target `course_app`, CMake biết phải biên dịch cả hai source. Header cung cấp khai báo cho `main.cpp`; object tạo từ `math_utils.cpp` cung cấp định nghĩa cho linker. Namespace `course` giảm nguy cơ đụng tên với hàm `square` ở vùng tên khác.

## 8. Thực hành

Tạo dự án nhỏ gồm `main.cpp`, `temperature.hpp`, `temperature.cpp` và `CMakeLists.txt`. Header khai báo hàm chuyển độ C sang độ F; source định nghĩa hàm theo công thức $F = C \times 9/5 + 32$; main gọi hàm và in kết quả cho một giá trị bạn tự chọn. Dùng namespace `course` và include guard.

- [ ] Header chỉ chứa khai báo cần thiết và có include guard.
- [ ] Source include header tương ứng và định nghĩa hàm đúng namespace.
- [ ] CMake có một executable target gồm đủ hai source.
- [ ] Target yêu cầu chuẩn C++20 và có include directory nếu header nằm ở thư mục riêng.
- [ ] Build ở cấu hình debug, bật warnings phù hợp compiler và thử sanitizer nếu được hỗ trợ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế hợp lệ là đặt `temperature.hpp` trong `include/`, còn hai `.cpp` trong `src/`. Header khai báo `double celsius_to_fahrenheit(double celsius);` bên trong `namespace course`. Source include header, rồi định nghĩa hàm trả về `celsius * 9.0 / 5.0 + 32.0`; dùng số thực để không vô tình thực hiện phép chia nguyên. CMake tạo executable từ `src/main.cpp` và `src/temperature.cpp`, đặt `include` bằng `target_include_directories` và yêu cầu `cxx_std_20`. Main gọi `course::celsius_to_fahrenheit` rồi in giá trị. Cờ warnings và sanitizer nên được thêm theo compiler và target.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khai báo với định nghĩa** — khai báo mô tả chữ ký; định nghĩa cung cấp thân hàm hoặc nội dung thực thể.
- **Nhầm include guard với ODR** — guard ngăn header lặp trong một translation unit; ODR điều chỉnh số định nghĩa trong toàn chương trình.
- **Nhầm CMake với compiler** — CMake mô tả và điều phối build; compiler dịch mã C++, linker ghép các phần.
- **Nhầm debug với release là đổi chuẩn C++** — chúng là cấu hình build với lựa chọn tối ưu hóa và thông tin debug khác nhau.

## 10. Giải thích bằng lời của bạn

1. Vì sao dự án nhiều tệp cần header và source?
2. Include guard giải quyết vấn đề gì, và nó không giải quyết vấn đề gì?
3. Target CMake cần khai báo những thông tin nào để build ứng dụng?
4. Khi nào bạn chọn debug, release, warnings hoặc sanitizer?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của header trong dự án C++ nhiều tệp là gì?

A. Chứa giao diện khai báo mà các tệp khác cần dùng  
B. Thay linker ghép mọi thư viện của ứng dụng  
C. Lưu executable sau khi build hoàn tất  
D. Bắt compiler luôn chọn tối ưu hóa release  

**Đáp án:** A. **Giải thích:** Header công bố khai báo và kiểu cần thiết; linker, executable và cấu hình tối ưu hóa có vai trò khác.

### Câu 2

Đâu là cách phù hợp để một hàm không phải template có định nghĩa dùng chung trong nhiều tệp?

A. Đặt cùng thân hàm trong mọi `.cpp` để mỗi tệp tự có bản sao  
B. Khai báo trong header và định nghĩa một lần trong `.cpp`  
C. Include tệp `.cpp` đó vào từng source sử dụng  
D. Bỏ khai báo và để linker tự suy ra chữ ký hàm  

**Đáp án:** B. **Giải thích:** Header cung cấp khai báo, một source cung cấp định nghĩa duy nhất; các lựa chọn khác dễ vi phạm ODR hoặc không hợp lệ.

### Câu 3

Trong CMake, target `course_app` gồm `main.cpp` và `math.cpp`. Tác dụng của việc liệt kê cả hai source trong `add_executable` là gì?

A. Yêu cầu linker dịch hai tệp thành một header  
B. Đảm bảo mọi compiler dùng cùng một trình gỡ lỗi  
C. Cho build system biết các source tạo nên executable đó  
D. Tự động biến mọi hàm trong hai tệp thành template  

**Đáp án:** C. **Giải thích:** Danh sách source xác định đầu vào của target; nó không biến đổi loại hàm hoặc ấn định debugger.

### Câu 4

Đúng hay sai: `#pragma once` là chỉ thị được chuẩn C++ quy định, còn include guard chỉ là mở rộng riêng của compiler.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Include guard dùng chỉ thị tiền xử lý chuẩn; `#pragma once` được hỗ trợ rộng nhưng không thuộc chuẩn C++.

### Câu 5

Cách làm nào phù hợp để hạn chế xung đột tên trong thư viện C++? (chọn nhiều)

A. Đặt các tên liên quan trong namespace riêng  
B. Viết `using namespace` trong mọi header công khai  
C. Dùng tên có định danh rõ như `course::square`  
D. Đặt cùng định nghĩa hàm toàn cục trong nhiều source  

**Đáp án:** A, C. **Giải thích:** Namespace và tên định danh đầy đủ giúp phân biệt tên; `using namespace` trong header làm rò rỉ tên, còn định nghĩa lặp có thể vi phạm ODR.

### Câu 6

Vì sao template thường có phần định nghĩa trong header?

A. Để CMake bỏ qua bước liên kết  
B. Vì header luôn được biên dịch đúng một lần toàn dự án  
C. Vì template không thể có tham số kiểu  
D. Compiler cần thấy định nghĩa khi khởi tạo template với kiểu cụ thể  

**Đáp án:** D. **Giải thích:** Khi khởi tạo template, compiler thường cần phần định nghĩa; header được include vào translation unit chứ không chỉ xử lý một lần toàn dự án.

### Câu 7

Đúng hay sai: Bật AddressSanitizer trong một lần chạy giúp chứng minh ứng dụng không còn bất kỳ lỗi bộ nhớ nào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sanitizer có thể phát hiện một số lỗi quan sát được trong lần chạy được instrument, nhưng không chứng minh không còn lỗi.

### Câu 8

Nêu ngắn gọn cách tổ chức ba tệp `main.cpp`, `widget.hpp`, `widget.cpp` để chương trình gọi được `Widget::show` mà tránh lỗi định nghĩa trùng.

**Đáp án:** `widget.hpp` khai báo lớp và hàm thành viên, có include guard; `widget.cpp` include header và định nghĩa `Widget::show` một lần. `main.cpp` include header để tạo và dùng `Widget`, còn CMake liệt kê cả hai tệp `.cpp` trong target.

## 12. Tóm tắt kiến thức

- Header công bố giao diện; source thường chứa định nghĩa và được biên dịch thành object file.
- Include guard hoặc `#pragma once` ngăn header bị xử lý lặp trong một translation unit.
- Namespace tổ chức tên; ODR giúp tránh nhiều định nghĩa không hợp lệ trong chương trình.
- CMake khai báo target, source, chuẩn C++ và dependency để điều phối quá trình build.
- Debug hỗ trợ lần lỗi; release thường tối ưu hóa; warnings và sanitizer giúp phát hiện vấn đề nhưng không thay thế kiểm thử.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- CMake: Build System Documentation
- C++ One Definition Rule

## 14. Bài học tiếp theo

Đọc [Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++](./05-kiem-thu-go-loi-va-hoan-thien-ung-dung-c.md) để học cách kiểm tra hành vi chương trình và xử lý lỗi có hệ thống.
