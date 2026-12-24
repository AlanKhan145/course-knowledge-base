---
id: "cpp--07"
title: "Tệp nguồn, tệp thực thi và lệnh biên dịch từ terminal"
description: "Phân biệt tệp mã nguồn với chương trình thực thi và tự biên dịch, chạy một chương trình C++ từ terminal."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "terminal", "bien-dich"]
objectives:
  - "Giải thích vai trò của tệp nguồn và tệp thực thi trong quy trình biên dịch."
  - "So sánh hậu tố tệp nguồn và cách đặt tên tệp thực thi trên các hệ điều hành."
  - "Liệt kê, chỉnh sửa, biên dịch và chạy chương trình C++ từ terminal."
  - "Vận dụng lệnh biên dịch có chỉ định tệp đầu ra để tạo và chạy chương trình nhỏ."
prerequisites:
  - "Compiler, IDE và thao tác terminal cơ bản"
assessment: true
---

# Tệp nguồn, tệp thực thi và lệnh biên dịch từ terminal

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối mã C++ bạn viết với chương trình mà hệ điều hành có thể chạy. Nắm được tên tệp, lệnh biên dịch và lệnh chạy giúp bạn tự kiểm soát quy trình thay vì phụ thuộc hoàn toàn vào nút bấm trong IDE.

## 1. Tổng quan

Một chương trình bắt đầu từ văn bản mã nguồn do lập trình viên viết, sau đó được trình biên dịch chuyển thành tệp thực thi. Terminal cho phép bạn quan sát các tệp trong thư mục, chỉnh sửa chúng, yêu cầu biên dịch và chạy kết quả. Ghi chú nhập môn thường minh họa bằng C, vì vậy bài này giữ lại các lệnh C tương ứng và chỉ rõ cách dùng tương tự với C++. Bài nằm sau phần làm quen compiler, IDE và terminal; tiếp theo bạn sẽ xem IDE cùng đặc điểm của ngôn ngữ biên dịch hiệu năng cao.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tệp nguồn và tệp thực thi trong quy trình biên dịch.
- [ ] So sánh hậu tố tệp nguồn và cách đặt tên tệp thực thi trên các hệ điều hành.
- [ ] Liệt kê, chỉnh sửa, biên dịch và chạy chương trình C++ từ terminal.
- [ ] Vận dụng lệnh biên dịch có chỉ định tệp đầu ra để tạo và chạy chương trình nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết mở terminal, chuyển đến thư mục dự án và hiểu rằng lệnh được nhập tại vị trí hiện hành sẽ thao tác trên thư mục đó. Xem lại [Compiler, IDE và thao tác terminal cơ bản](./02-compiler-ide-va-thao-tac-terminal-co-ban.md). Hai ý cần nhớ: compiler là chương trình dịch mã, còn terminal là nơi nhập lệnh để yêu cầu hệ điều hành và công cụ thực hiện công việc.

## 4. Thử đoán trước

1. Vì sao sửa tệp `.cpp` chưa chắc làm thay đổi chương trình đã biên dịch?
2. Nếu muốn đặt tên tệp đầu ra là `hello`, phần nào của lệnh biên dịch cần thay đổi?
3. Cùng một chương trình, lệnh chạy có nhất thiết giống nhau trên Windows và Linux không?

## 5. Kiến thức cốt lõi

### 5.1. Tệp nguồn chứa mã bạn viết

**Source file** (tệp nguồn) là tệp văn bản chứa mã chương trình. Với C, hậu tố thường gặp là `.c`, chẳng hạn `hello.c`. Với C++, hậu tố phổ biến là `.cpp`, chẳng hạn `hello.cpp`; một số dự án cũng dùng `.cc` hoặc `.cxx`. Hậu tố giúp người và công cụ nhận biết ngôn ngữ, nhưng chỉ đổi tên tệp không biến mã C thành C++ hay ngược lại.

### 5.2. Tệp thực thi là đầu ra có thể chạy

**Executable** (tệp thực thi) là sản phẩm mà hệ điều hành có thể nạp và chạy sau khi quá trình biên dịch, liên kết thành công. Trên Windows, tệp thực thi thường có hậu tố `.exe`, ví dụ `hello.exe`. Trên Linux và macOS, thường không có hậu tố bắt buộc; tên có thể đơn giản là `hello`. Đầu ra gắn với hệ điều hành và kiến trúc phù hợp, nên tệp tạo cho Windows không mặc nhiên chạy được trên Linux.

### 5.3. Từ mã nguồn đến chương trình

Ở mức khái quát, compiler đọc mã nguồn, kiểm tra và dịch; sau đó các phần cần thiết được liên kết để tạo chương trình. Khi có lỗi cú pháp hoặc không tìm thấy thành phần cần thiết, lệnh biên dịch báo lỗi và thường không tạo ra tệp thực thi mới dùng được.

```mermaid
flowchart LR
    A["Tệp nguồn .cpp"] --> B["Compiler và linker"]
    B --> C["Tệp thực thi"]
    C --> D["Hệ điều hành chạy"]
```

Tệp nguồn và tệp thực thi là hai tệp khác nhau. Biên dịch lại sau khi sửa nguồn cập nhật đầu ra; nếu chỉ chạy tệp cũ, bạn có thể vô tình xem hành vi của phiên bản trước.

### 5.4. Các lệnh terminal căn bản

Lệnh `ls` liệt kê các mục trong thư mục hiện hành trên nhiều môi trường Unix-like. Trên Windows, lệnh thường dùng là `dir`; một số terminal Windows cũng cung cấp `ls` như bí danh. Lệnh `vi <đường_dẫn_file>` mở tệp bằng trình soạn thảo vi, nếu vi đã cài. Trong ghi chú C, một dòng kế tiếp bị dính vào lệnh vi trông như `r<đường_dẫn_file_mới>`; đó không phải một lệnh shell hoàn chỉnh để tạo hay đổi tên tệp. Để đổi tên hoặc sao chép tệp, dùng lệnh phù hợp với hệ điều hành hoặc trình quản lý tệp.

### 5.5. Lệnh biên dịch và chạy

Với chương trình C, lệnh mẫu là `gcc ten_file.c -o ten_file_thuc_thi`. `gcc` gọi trình biên dịch C; `-o` chỉ định tên đầu ra. Với C++, dùng `g++ ten_file.cpp -o ten_file_thuc_thi` (hoặc compiler C++ tương ứng). Trên Unix-like, chạy tệp tại thư mục hiện hành bằng `./ten_file_thuc_thi`. Trên Windows, có thể chạy `ten_file_thuc_thi.exe` trong PowerShell bằng `./ten_file_thuc_thi.exe`; trong Command Prompt thường nhập `ten_file_thuc_thi.exe`.

| Thành phần | Ví dụ C | Ví dụ C++ | Ý nghĩa |
|---|---|---|---|
| Tệp nguồn | `hello.c` | `hello.cpp` | Văn bản mã do bạn viết |
| Compiler | `gcc` | `g++` | Dịch chương trình |
| Cờ đầu ra | `-o hello` | `-o hello` | Đặt tên tệp kết quả |
| Lệnh chạy Unix-like | `./hello` | `./hello` | Chạy tệp trong thư mục hiện hành |
| Tệp đầu ra Windows | `hello.exe` | `hello.exe` | Tên thực thi thường có hậu tố `.exe` |

## 6. Giải thích chi tiết

Terminal chạy lệnh trong một thư mục cụ thể. Nếu bạn gõ `g++ hello.cpp -o hello` khi thư mục hiện hành không chứa `hello.cpp`, compiler không tự đoán nơi bạn định tìm tệp. Hãy kiểm tra vị trí bằng lệnh xem thư mục, hoặc cung cấp đường dẫn chính xác. Tên có khoảng trắng cần được đặt trong dấu nháy, ví dụ `g++ "bai tap.cpp" -o bai_tap`.

Tùy chọn `-o` tách tên nguồn khỏi tên kết quả. Không có nó, compiler có thể tạo tên đầu ra mặc định, thường là `a.out` trên Unix-like hoặc tên mặc định tương ứng của công cụ trên Windows. Chỉ định tên giúp biết rõ tệp nào cần chạy và tránh nhầm với sản phẩm cũ. Một thư mục dự án nhỏ có thể chứa `hello.cpp` và `hello` (hoặc `hello.exe`); khi nộp mã, thông thường cần tệp nguồn, còn tệp thực thi có thể phụ thuộc môi trường.

> [!TIP] Kiểm tra thư mục
> Trước khi biên dịch, liệt kê tệp và xác nhận đúng tên, đúng hậu tố. Trên Unix-like gõ `ls`; trên Windows có thể gõ `dir`.

> [!WARNING] Chạy đúng bản mới
> Sau khi sửa mã, hãy biên dịch lại và đọc thông báo lỗi. Lệnh chạy không biên dịch lại nguồn; nó chỉ khởi chạy tệp thực thi hiện có.

Lệnh `./<đường_dẫn_file>` trong ghi chú là cách viết khái quát cho Unix-like: `./` chỉ tệp nằm dưới thư mục hiện hành. Thay phần trong ngoặc nhọn bằng tên thực, không gõ nguyên dấu `< >`. Ví dụ `./hello`. Trên Windows, quy tắc gọi lệnh khác đôi chút. Nếu terminal báo không tìm thấy lệnh, kiểm tra thư mục hiện hành, tên tệp và phần mở rộng trước khi kết luận compiler bị lỗi.

> [!NOTE] C và C++
> `gcc file.c -o app` là ví dụ biên dịch C. Với tệp C++, hãy dùng `g++ file.cpp -o app` để chọn chế độ biên dịch C++ và liên kết thư viện chuẩn C++ thích hợp.

## 7. Ví dụ minh họa

Giả sử bạn muốn tạo chương trình C++ nhỏ trong thư mục `thuc_hanh`, lưu mã dưới tên `hello.cpp`:

```cpp
#include <iostream>

int main() {
    std::cout << "Xin chao!\n";
}
```

Làm lần lượt:

1. Mở terminal tại `thuc_hanh`. Gõ `ls` trên Linux/macOS hoặc `dir` trên Windows. Việc này giúp xác nhận bạn ở đúng thư mục và nhìn thấy `hello.cpp`.
2. Biên dịch bằng `g++ hello.cpp -o hello`. Nếu không có thông báo lỗi và lệnh kết thúc thành công, compiler đã tạo đầu ra tên `hello` (trên Windows thường là `hello.exe`).
3. Trên Linux/macOS chạy `./hello`. Trên PowerShell chạy `./hello.exe`; trong Command Prompt chạy `hello.exe`.
4. Nếu bạn sửa dòng chữ trong mã, chạy lại bước biên dịch trước bước chạy. Nếu bỏ qua, đầu ra vẫn là chương trình được tạo từ phiên bản trước.

Để hiểu cú pháp nguồn, chú ý rằng `hello.cpp` là tệp bạn sửa; `hello` là chương trình được tạo. Hai tên có liên quan do bạn chọn qua `-o`, nhưng chúng không phải cùng một tệp.

## 8. Thực hành

Tạo tệp `tong.cpp` với chương trình in ra tổng của hai số nguyên cố định `7` và `5`. Biên dịch thành tệp `tong`, rồi chạy chương trình. Không cần nhập dữ liệu từ bàn phím.

- [ ] Lưu mã C++ trong tệp có hậu tố `.cpp`.
- [ ] Dùng `g++` và `-o tong` để biên dịch.
- [ ] Chạy tệp đầu ra theo quy tắc của hệ điều hành.
- [ ] Thay một số trong mã, biên dịch lại và chạy lần nữa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    std::cout << 7 + 5 << '\n';
}
```

Tại thư mục chứa tệp, chạy `g++ tong.cpp -o tong`, sau đó trên Linux/macOS dùng `./tong`; trên Windows dùng `./tong.exe` trong PowerShell hoặc `tong.exe` trong Command Prompt. Việc biên dịch lại sau khi sửa số bảo đảm chương trình thực thi phản ánh mã nguồn mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tệp nguồn với tệp thực thi** — nguồn là mã văn bản `.cpp`; thực thi là sản phẩm compiler tạo ra.
- **Nhầm lệnh biên dịch C với C++** — `gcc` thường dùng cho C; dùng `g++` cho chương trình C++.
- **Nhầm liệt kê tệp với chạy tệp** — `ls` hoặc `dir` chỉ cho xem nội dung thư mục; `./hello` khởi chạy chương trình trên Unix-like.
- **Nhầm sửa nguồn với cập nhật đầu ra** — sửa `hello.cpp` không tự động biên dịch lại; phải chạy lệnh compiler lần nữa.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ tệp `.cpp` đến chương trình có thể chạy.
2. Hãy giải thích `-o` làm gì trong lệnh biên dịch.
3. Hãy nêu cách bạn xác nhận terminal đang ở đúng thư mục.
4. Hãy so sánh cách chạy `hello` trên Unix-like và Windows.

## 11. Câu hỏi ôn tập

### Câu 1

Hậu tố nào thường dùng cho tệp mã nguồn C++?

A. `.cpp`  
B. `.exe`  
C. `.out`  
D. `.bin`  

**Đáp án:** A. **Giải thích:** `.cpp` thường đánh dấu mã nguồn C++; `.exe` thường là thực thi Windows, còn `.out` và `.bin` không phải hậu tố nguồn C++ phổ biến.

### Câu 2

Trên hệ điều hành Windows, hậu tố nào thường gắn với tệp thực thi?

A. `.h`  
B. `.exe`  
C. `.cpp`  
D. `.c`  

**Đáp án:** B. **Giải thích:** `.exe` thường dùng cho tệp chạy được trên Windows; `.cpp` và `.c` là hậu tố nguồn thường gặp, còn `.h` thường dùng cho header.

### Câu 3

Trong lệnh `g++ hello.cpp -o hello`, tùy chọn `-o` có tác dụng gì?

A. Mở tệp nguồn trong editor mặc định của terminal.  
B. Chỉ định tên tệp đầu ra do compiler tạo.  
C. Chạy chương trình sau khi biên dịch xong.  
D. Liệt kê các tệp trong thư mục hiện hành.  

**Đáp án:** B. **Giải thích:** `-o hello` đặt tên đầu ra là `hello`; mở, chạy và liệt kê là các thao tác khác.

### Câu 4

Chọn tất cả lệnh hoặc khẳng định đúng về thao tác terminal (chọn nhiều).

A. `ls` thường liệt kê các mục trong thư mục trên Unix-like.  
B. `vi hello.cpp` yêu cầu trình soạn thảo vi mở tệp.  
C. `./hello` là cách chạy tệp trong thư mục hiện hành trên Unix-like.  
D. `g++ hello.cpp -o hello` là lệnh biên dịch C thuần túy.  

**Đáp án:** A, B, C. **Giải thích:** A, B và C mô tả đúng các lệnh; D sai vì `g++` dùng chế độ C++.

### Câu 5

Đúng hay sai: Sau khi sửa `hello.cpp`, tệp thực thi đã tạo trước đó tự động được biên dịch lại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sửa tệp nguồn không tự chạy compiler; cần biên dịch lại để cập nhật tệp thực thi.

### Câu 6

Lệnh nào phù hợp để biên dịch tệp C `tinh.c` thành đầu ra tên `tinh`?

A. `vi tinh.c -o tinh`  
B. `ls tinh.c -o tinh`  
C. `gcc tinh.c -o tinh`  
D. `./tinh.c -o tinh`  

**Đáp án:** C. **Giải thích:** `gcc` biên dịch mã C và `-o tinh` đặt tên đầu ra; các lệnh còn lại không thực hiện việc đó.

### Câu 7

Vì sao lệnh chạy trên Unix-like thường viết `./hello` thay vì chỉ `hello`?

**Đáp án:** `./` chỉ rõ rằng `hello` nằm trong thư mục hiện hành. Cách này tránh phụ thuộc vào việc thư mục đó có nằm trong danh sách đường dẫn tìm lệnh hay không.

## 12. Tóm tắt kiến thức

- Tệp nguồn C thường dùng `.c`; tệp nguồn C++ thường dùng `.cpp`.
- Tệp thực thi là đầu ra có thể chạy; trên Windows thường có hậu tố `.exe`.
- `ls` liệt kê tệp trên Unix-like; Windows thường có `dir`; `vi <tệp>` mở editor vi nếu được cài.
- `gcc` biên dịch C, còn `g++` dùng cho C++; `-o` đặt tên đầu ra.
- `./ten_chuong_trinh` chạy tệp trong thư mục hiện hành trên Unix-like; Windows có cú pháp chạy phù hợp với shell.
- Sửa mã nguồn không cập nhật chương trình đã biên dịch cho đến khi biên dịch lại.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- GCC: compiler và tùy chọn dòng lệnh

## 14. Bài học tiếp theo

[IDE và đặc điểm của ngôn ngữ biên dịch hiệu năng cao](./04-ide-va-dac-diem-cua-ngon-ngu-bien-dich-hieu-nang-cao.md) sẽ giúp bạn kết nối quy trình biên dịch này với cách IDE tổ chức công cụ và hỗ trợ phát triển.
