---
id: "cpp--09"
title: "Cấu trúc chương trình đầu tiên và quy tắc cú pháp"
description: "Đọc, giải thích và viết được chương trình C++ tối giản với cú pháp đúng và điểm bắt đầu thực thi rõ ràng."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "cu-phap", "chuong-trinh-dau-tien"]
objectives:
  - "Giải thích vai trò của chỉ thị include, hàm main và câu lệnh return 0 trong chương trình C++."
  - "Phân biệt vai trò của ngoặc nhọn, ngoặc đơn, dấu nháy kép và dấu chấm phẩy."
  - "Vận dụng quy tắc cú pháp để viết và rà soát một chương trình C++ tối giản."
  - "Nhận diện lỗi cú pháp phổ biến trong chương trình đầu tiên."
prerequisites:
  - "IDE và đặc điểm của ngôn ngữ biên dịch hiệu năng cao"
assessment: true
---

# Cấu trúc chương trình đầu tiên và quy tắc cú pháp

> [!SUMMARY] Tóm tắt nhanh
> Một chương trình C++ có cấu trúc giúp trình biên dịch hiểu mã và giúp người đọc lần theo luồng thực thi. Bài này giải thích bộ khung tối giản, cách xuất dòng chữ đầu tiên và những ký hiệu cú pháp cần khớp chính xác.

## 1. Tổng quan

Sau khi đã biết dùng IDE và trình biên dịch, bước tiếp theo là nhìn vào cấu trúc bên trong một chương trình nhỏ. Ta sẽ dùng ví dụ in dòng chữ “Hello, world!” để nhận diện phần khai báo thư viện, hàm chính và câu lệnh kết thúc. Các khái niệm được giới thiệu trong tài liệu nhập môn C như `#include`, `main`, ngoặc và dấu chấm phẩy vẫn hữu ích, nhưng bài này trình bày bằng C++ và thư viện chuẩn hiện đại. Nắm được bộ khung này giúp bạn phân biệt lỗi cấu trúc với lỗi trong logic khi biên dịch.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của chỉ thị include, hàm main và câu lệnh return 0 trong chương trình C++.
- [ ] Phân biệt vai trò của ngoặc nhọn, ngoặc đơn, dấu nháy kép và dấu chấm phẩy.
- [ ] Vận dụng quy tắc cú pháp để viết và rà soát một chương trình C++ tối giản.
- [ ] Nhận diện lỗi cú pháp phổ biến trong chương trình đầu tiên.

## 3. Kiến thức cần chuẩn bị

Bài này nối tiếp [IDE và đặc điểm của ngôn ngữ biên dịch hiệu năng cao](./04-ide-va-dac-diem-cua-ngon-ngu-bien-dich-hieu-nang-cao.md). Bạn nên nhận biết tệp nguồn và biết rằng trình biên dịch kiểm tra mã trước khi tạo chương trình chạy được. Hai ý cần nhớ: mã nguồn phải tuân theo cú pháp của ngôn ngữ; chương trình đã biên dịch mới có thể được chạy như một chương trình độc lập trong môi trường phù hợp.

## 4. Thử đoán trước

1. Nếu thiếu dấu `;` sau một câu lệnh, trình biên dịch có thể phản ứng ở dòng nào?
2. Vì sao `main` cần một cặp ngoặc nhọn?
3. Trong câu lệnh in chữ, dấu nháy kép bao quanh phần nào?

## 5. Kiến thức cốt lõi

### 5.1. Một chương trình C++ tối giản

```cpp
#include <iostream>

int main() {
    std::cout << "Hello, world!\n";
    return 0;
}
```

Đoạn mã có thể chia thành ba phần: đưa khai báo cần dùng vào phạm vi, định nghĩa hàm bắt đầu chương trình, rồi viết các câu lệnh trong thân hàm. `std::cout` là luồng xuất chuẩn của C++; `<<` đưa dữ liệu vào luồng đó. Ký tự `\n` trong chuỗi yêu cầu xuống dòng khi hiển thị.

Ví dụ C nhập môn thường dùng `#include <stdio.h>` và `printf("hello world\n");`. Đó là cú pháp C hợp lệ, nhưng trong bài C++ ta dùng `<iostream>` cùng `std::cout` để giới thiệu cách xuất thông dụng của thư viện chuẩn C++. Không nên trộn hai kiểu chỉ vì chúng cùng có thể in văn bản.

### 5.2. Chỉ thị include và thư viện

**Header** (tệp tiêu đề) như `<iostream>` cung cấp các khai báo để mã nguồn sử dụng các thành phần thư viện tương ứng. Dòng `#include <iostream>` là **preprocessor directive** (chỉ thị tiền xử lý): nó bắt đầu bằng `#` và không phải câu lệnh C++ kết thúc bằng dấu chấm phẩy.

Trong ví dụ, `std::cout` thuộc không gian tên `std`. Viết đầy đủ `std::cout` nói rõ ta đang dùng tên `cout` trong thư viện chuẩn, tránh phụ thuộc vào việc đưa toàn bộ tên của `std` vào phạm vi hiện tại. Bài này chỉ cần một header; chương trình lớn có thể cần nhiều header theo chức năng được dùng.

### 5.3. Hàm main là điểm bắt đầu

**Function** (hàm) là một khối mã có tên và có thể được gọi để thực hiện công việc. Khi một chương trình C++ thông thường bắt đầu, hàm có tên `main` là điểm vào do môi trường thực thi gọi. Dạng `int main()` cho biết hàm trả về một giá trị kiểu `int` và không nhận tham số trong ví dụ này.

Cặp `()` thuộc phần khai báo hàm. Cặp `{}` bao quanh **function body** (thân hàm), tức các câu lệnh sẽ được thực hiện. Thứ tự trong thân hàm là thứ tự chương trình đi qua ở ví dụ đơn giản này: xuất văn bản trước, rồi trả về trạng thái kết thúc.

### 5.4. Kết quả kết thúc và dấu câu cú pháp

`return 0;` kết thúc hàm `main` và trả về mã trạng thái bằng 0, thường biểu thị chương trình kết thúc thành công. Trong C++, đi đến cuối `main` cũng tương đương trả về 0, nhưng viết rõ `return 0;` ở ví dụ đầu giúp người mới nhận ra hàm có giá trị trả về.

| Ký hiệu | Vai trò trong ví dụ | Ghi nhớ |
|---|---|---|
| `{ }` | Mở và đóng thân hàm | Hai ngoặc phải cân bằng và đúng cặp |
| `( )` | Bao phần tham số của hàm | Cặp ngoặc thuộc cấu trúc khai báo hàm |
| `" "` | Bao nội dung chuỗi văn bản | Dấu mở và đóng phải cùng loại |
| `;` | Kết thúc câu lệnh | Thường đặt sau câu lệnh C++ |
| `#` | Bắt đầu chỉ thị tiền xử lý | Dòng include không thêm `;` |

### 5.5. Cú pháp và cách trình bày

**Syntax** (cú pháp) là quy tắc về cách ghép từ khóa, tên, dấu và biểu thức để mã có cấu trúc hợp lệ. Trình biên dịch có thể báo lỗi nếu thiếu ngoặc hoặc dấu chấm phẩy. Thụt lề và dòng trống thường không đổi ý nghĩa cú pháp của đoạn mã này, nhưng giúp mắt người đọc thấy được khối nào nằm bên trong khối nào.

```mermaid
flowchart TD
    A["Chỉ thị include"] --> B["Khai báo main"]
    B --> C["Thân hàm trong ngoặc nhọn"]
    C --> D["Câu lệnh xuất có dấu chấm phẩy"]
    D --> E["Trả về trạng thái kết thúc"]
```

## 6. Giải thích chi tiết

Khi trình biên dịch đọc `int main() {`, nó cần tìm phần thân hàm tương ứng. Nếu dấu `}` bị thiếu, cấu trúc chưa khép lại và trình biên dịch có thể báo lỗi tại cuối tệp hoặc ở một vị trí khác với nơi bạn thực sự quên dấu. Vì vậy, hãy đọc cặp mở và đóng cùng nhau, thay vì chỉ nhìn từng dòng riêng lẻ.

Dấu chấm phẩy cũng là ranh giới quan trọng. `std::cout << "Hello, world!\n";` là một câu lệnh hoàn chỉnh. Nếu quên `;`, thông báo lỗi đôi khi xuất hiện ở dòng kế tiếp, vì trình biên dịch chỉ nhận ra nó chưa thấy kết thúc khi tiếp tục đọc. Khi gặp lỗi như vậy, kiểm tra dòng hiện tại và dòng ngay trước đó.

Dấu ngoặc đơn và dấu nháy kép có ý nghĩa khác nhau. `main()` dùng ngoặc đơn cho phần tham số. `"Hello, world!\n"` dùng nháy kép để tạo một chuỗi. Nếu viết `"Hello, world!\n);`, dấu nháy kép chưa đóng; phần còn lại có thể bị hiểu thành nội dung chuỗi thay vì mã lệnh.

> [!TIP] Rà soát theo cặp
> Quét mã để ghép từng `{` với `}`, từng `(` với `)`, và từng dấu `"` mở với dấu đóng. Sau đó mới rà dấu `;` ở cuối từng câu lệnh.

> [!WARNING] Đừng thêm dấu tùy tiện
> `#include <iostream>` không kết thúc bằng `;`. Đây là chỉ thị tiền xử lý, khác với câu lệnh `return 0;` trong thân hàm.

> [!NOTE] Tên có phân biệt hoa thường
> C++ phân biệt chữ hoa và chữ thường. `main` và `Main` là hai tên khác nhau; viết sai tên hàm bắt đầu có thể khiến chương trình không liên kết hoặc không chạy theo dự kiến.

Cú pháp đúng chưa đảm bảo chương trình giải quyết đúng yêu cầu. Một chương trình có thể biên dịch và chạy nhưng in sai nội dung vì chuỗi không đúng. Trong bài này, mục tiêu là tạo bộ khung hợp lệ và hiểu từng ký hiệu. Phần dữ liệu, biểu thức và xử lý đầu vào sẽ được học tiếp ở các bài sau.

## 7. Ví dụ minh họa

Giả sử bạn muốn chương trình hiển thị lời chào `Xin chao!` trên một dòng.

Bước 1: cần xuất văn bản, nên thêm `#include <iostream>`. Chỉ thị này cung cấp khai báo cần thiết cho `std::cout`.

Bước 2: tạo `int main() { ... }`, vì đây là hàm điểm vào của chương trình. Dùng ngoặc nhọn mở sau phần khai báo và đóng sau các câu lệnh.

Bước 3: đặt câu lệnh xuất vào trong thân hàm: `std::cout << "Xin chao!\n";`. Dấu nháy kép bao chuỗi, `<<` gửi chuỗi tới luồng xuất, `\n` yêu cầu xuống dòng, còn `;` kết thúc câu lệnh.

Bước 4: viết `return 0;` trước dấu `}`. Giá trị 0 biểu thị trạng thái kết thúc thành công.

```cpp
#include <iostream>

int main() {
    std::cout << "Xin chao!\n";
    return 0;
}
```

Đọc từ trên xuống: chương trình chuẩn bị khai báo thư viện, định nghĩa điểm bắt đầu, xuất một chuỗi, rồi hoàn thành hàm. Thử thay đổi nội dung chuỗi và giữ nguyên các ký hiệu cấu trúc để quan sát phần nào là nội dung hiển thị, phần nào là cú pháp.

## 8. Thực hành

Tạo tệp nguồn `main.cpp` và viết chương trình C++ in `Toi dang hoc C++` trên một dòng. Sau đó rà soát mã theo checklist. Biên dịch bằng lệnh hoặc nút chạy đã dùng trong bài trước; nếu có lỗi, đọc vị trí báo lỗi và kiểm tra các dòng lân cận.

- [ ] Có `#include <iostream>` ở đầu tệp.
- [ ] Có hàm `int main()` với ngoặc nhọn mở và đóng.
- [ ] Câu lệnh xuất dùng `std::cout` và chuỗi đặt trong dấu nháy kép.
- [ ] Câu lệnh xuất và `return 0;` đều có dấu chấm phẩy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    std::cout << "Toi dang hoc C++\n";
    return 0;
}
```

`#include` cho phép dùng `std::cout`; hàm `main` chứa các câu lệnh; chuỗi nằm giữa dấu nháy kép; mỗi câu lệnh kết thúc bằng `;`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chỉ thị include với câu lệnh** — `#include <iostream>` không cần dấu `;`; `std::cout` và `return` là các câu lệnh trong hàm.
- **Nhầm ngoặc nhọn với ngoặc đơn** — `{}` bao thân hàm; `()` bao phần tham số của hàm.
- **Nhầm dấu nháy kép với dấu nháy đơn** — chuỗi văn bản trong ví dụ được bao bởi `"`; không thay bằng dấu nháy đơn.
- **Nhầm mã biên dịch được với mã đúng yêu cầu** — cú pháp hợp lệ chỉ cho biết cấu trúc được chấp nhận, không xác nhận nội dung in ra đã đúng mong muốn.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao chương trình cần có hàm `main`.
2. Hãy mô tả nhiệm vụ của `#include <iostream>` trong ví dụ.
3. Hãy phân biệt vai trò của `{}`, `()` và `""` bằng một câu cho mỗi loại.
4. Hãy giải thích ý nghĩa của `return 0;` và dấu `;` trong chương trình.

## 11. Câu hỏi ôn tập

### Câu 1

Trong chương trình C++ thông thường, hàm nào là điểm bắt đầu thực hiện?

A. `main`  
B. `cout`  
C. `include`  
D. `return`  

**Đáp án:** A. **Giải thích:** `main` là điểm vào của chương trình; `cout` là luồng xuất, `include` là một chỉ thị, còn `return` là từ khóa dùng trong hàm.

### Câu 2

Dòng nào đưa khai báo luồng xuất chuẩn vào chương trình?

A. `using std::cout;`  
B. `#include <iostream>`  
C. `int main();`  
D. `return 0;`  

**Đáp án:** B. **Giải thích:** `<iostream>` là header được include để dùng luồng xuất chuẩn; các dòng còn lại không include header đó.

### Câu 3

Trong `int main() { ... }`, cặp ký hiệu nào bao quanh thân hàm?

A. Dấu nháy kép  
B. Dấu ngoặc đơn  
C. Dấu ngoặc nhọn  
D. Dấu ngoặc vuông  

**Đáp án:** C. **Giải thích:** Ngoặc nhọn bao phần thân hàm; ngoặc đơn thuộc phần tham số, dấu nháy kép bao chuỗi và ngoặc vuông không dùng cho thân hàm.

### Câu 4

Trong câu `std::cout << "Xin chao!\n";`, ký hiệu nào kết thúc câu lệnh?

A. `<<`  
B. `\n`  
C. `"`  
D. `;`  

**Đáp án:** D. **Giải thích:** Dấu chấm phẩy kết thúc câu lệnh C++; `<<` đưa dữ liệu vào luồng, `\n` nằm trong chuỗi và `"` bao chuỗi.

### Câu 5

(chọn nhiều) Những nhận định nào đúng về bộ khung chương trình C++ tối giản?

A. `return 0;` trong `main` biểu thị kết thúc thành công.  
B. Mọi dòng mã, kể cả `#include`, đều phải kết thúc bằng dấu chấm phẩy.  
C. Cặp ngoặc nhọn bao các câu lệnh trong thân hàm.  
D. `std::cout` là cú pháp khai báo hàm chính.  

**Đáp án:** A, C. **Giải thích:** A và C đúng; `#include` không cần dấu chấm phẩy, còn `std::cout` là luồng xuất chứ không phải khai báo hàm.

### Câu 6

Đúng hay sai: dấu ngoặc kép mở một chuỗi phải được đóng bằng dấu ngoặc kép tương ứng để mã có cấu trúc đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chuỗi được bao bằng cặp dấu nháy kép; thiếu dấu đóng sẽ làm mã bị phân tích sai hoặc gây lỗi biên dịch.

### Câu 7

Vì sao một chương trình cần cả dấu ngoặc nhọn cân bằng và dấu chấm phẩy ở câu lệnh xuất? Trả lời ngắn.

**Đáp án:** Ngoặc nhọn xác định phạm vi thân hàm và phải đóng khớp; dấu chấm phẩy đánh dấu kết thúc câu lệnh xuất để trình biên dịch phân tích đúng cấu trúc.

## 12. Tóm tắt kiến thức

- `#include <iostream>` cung cấp khai báo cần thiết để dùng luồng xuất chuẩn trong ví dụ C++.
- Hàm `int main()` là điểm vào; các câu lệnh của ví dụ nằm trong cặp `{}`.
- `std::cout << "...";` xuất chuỗi; dấu nháy kép bao chuỗi và `;` kết thúc câu lệnh.
- `return 0;` kết thúc `main` với trạng thái thành công.
- Cú pháp chính xác và trình bày dễ đọc giúp rà lỗi, nhưng mã hợp cú pháp vẫn cần đúng yêu cầu của chương trình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành.
- C++ Working Draft: chương về các chương trình C++ và hàm `main`.
- C++ Standard Library: iostream library.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Công cụ và chương trình đầu tiên](./06-on-tap-cong-cu-va-chuong-trinh-dau-tien.md) để củng cố quy trình từ tệp nguồn đến chương trình chạy được và tự kiểm tra các khái niệm của module.
