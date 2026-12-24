---
id: "cpp--16"
title: "Ôn tập: Dữ liệu và biểu thức"
description: "Hệ thống hóa cách chọn kiểu dữ liệu, đọc biểu thức, nhập xuất và kiểm tra hai chương trình tính diện tích, quãng đường."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "du-lieu", "bieu-thuc"]
objectives:
  - "Giải thích vai trò của biến, hằng và kiểu dữ liệu trong các phép tính."
  - "Phân tích thứ tự tính toán và ảnh hưởng của phép chia nguyên."
  - "So sánh cách nhập xuất trong C và C++ hiện đại."
  - "Vận dụng công thức diện tích và đổi quãng đường để kiểm tra chương trình."
prerequisites:
  - "Toán tử, biểu thức và ép kiểu"
assessment: true
---

# Ôn tập: Dữ liệu và biểu thức

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách lưu dữ liệu, tính toán và trình bày kết quả qua hai tình huống: tính diện tích hình tròn và đổi quãng đường marathon. Nắm chắc kiểu dữ liệu cùng thứ tự phép tính giúp phát hiện lỗi trước khi chương trình đi vào rẽ nhánh và vòng lặp.

## 1. Tổng quan

Trong module này, ta đã đi từ việc đọc một chương trình tính diện tích đến phân tích công thức đổi quãng đường, rồi học kiểu dữ liệu, biến, hằng, nhập xuất, toán tử và ép kiểu. Những phần ấy liên kết chặt chẽ: dữ liệu đầu vào được lưu trong biến, biểu thức xử lý dữ liệu, còn đầu ra giúp người dùng đọc kết quả.

Bài ôn tập dùng hai ví dụ cụ thể. Chương trình diện tích nhận bán kính, tính $A = \pi r^2$ rồi in bán kính và diện tích. Chương trình quãng đường kết hợp 26 dặm với 385 yard, đổi sang kilômét bằng hệ số 1.609 và phép chia cho 1760. Các con số này là số có trong tài liệu khóa học; phép tính minh họa tự tính được ghi rõ là tính tay.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của biến, hằng và kiểu dữ liệu trong hai chương trình.
- [ ] Phân tích được thứ tự phép tính và phân biệt phép chia nguyên với phép chia có phần lẻ.
- [ ] So sánh được nhập xuất kiểu C với cách viết C++ dùng luồng.
- [ ] Kiểm tra được công thức và phát hiện sai sót về kiểu, đơn vị hoặc định dạng.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Đọc chương trình tính diện tích và chuyển ví dụ sang C++](./01-doc-chuong-trinh-tinh-dien-tich-va-chuyen-vi-du.md), [Phân tích phép tính quãng đường và độ chính xác số](./02-phan-tich-phep-tinh-quang-duong-va-do-chinh-xac-so.md), [Kiểu dữ liệu, biến và hằng trong C++](./03-kieu-du-lieu-bien-va-hang-trong-c.md), và [Nhập xuất và định dạng với iostream](./04-nhap-xuat-va-dinh-dang-voi-iostream.md). Phần tiếp nối trực tiếp là [Toán tử, biểu thức và ép kiểu](./05-toan-tu-bieu-thuc-va-ep-kieu.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Dữ liệu đầu vào"] --> B["Biến và kiểu"]
    B --> C["Hằng số"]
    C --> D["Biểu thức"]
    B --> D
    D --> E["Phép tính và ép kiểu"]
    E --> F["Định dạng đầu ra"]
    F --> G["Kiểm tra kết quả"]
```

Đầu vào như bán kính hay số dặm cần được lưu bằng kiểu phù hợp. Hằng số giữ các giá trị cố định của mô hình, như hệ số đổi hoặc $pi$. Biểu thức kết hợp biến, hằng và toán tử theo thứ tự xác định. Cuối cùng, đầu ra và kiểm tra đơn vị cho biết chương trình có diễn đạt đúng bài toán hay không.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **data** (dữ liệu) | Giá trị chương trình tiếp nhận, lưu trữ hoặc xử lý. | Bán kính, số dặm, số yard. |
| **data type** (kiểu dữ liệu) | Quy định loại giá trị và các phép toán có ý nghĩa với giá trị đó. | `int` lưu số nguyên; `double` biểu diễn số có phần lẻ gần đúng. |
| **variable** (biến) | Tên gắn với một vùng lưu giá trị có thể được đọc hoặc cập nhật. | `double radius = 0.0;` |
| **constant** (hằng) | Giá trị được đặt tên và không dự định thay đổi trong phần tính toán. | `constexpr double pi = 3.14159;` |
| **expression** (biểu thức) | Tổ hợp toán hạng và toán tử tạo ra một giá trị. | `pi * radius * radius` |
| **operator** (toán tử) | Ký hiệu chỉ phép tính hoặc thao tác trên toán hạng. | `*` nhân, `+` cộng, `/` chia. |
| **integer division** (phép chia nguyên) | Phép chia giữa các toán hạng nguyên cho kết quả nguyên, bỏ phần lẻ. | `385 / 1760` có kết quả nguyên bằng 0. |
| **floating-point** (số dấu phẩy động) | Cách biểu diễn gần đúng nhiều giá trị có phần lẻ. | `double kilometers;` |
| **input** (đầu vào) | Dữ liệu chương trình nhận để xử lý. | Người dùng nhập bán kính. |
| **output** (đầu ra) | Dữ liệu chương trình trình bày cho người dùng. | In diện tích hoặc quãng đường. |
| **formatting** (định dạng) | Cách tổ chức và hiển thị dữ liệu đầu ra. | Gắn nhãn đơn vị “kilometers”. |

## 6. Ví dụ minh họa

### Tính diện tích hình tròn

Mã C ban đầu dùng `#define PI 3.14159`, `double area`, `double radius`, `scanf("%lf", &radius)` và `printf`. Trong C++ hiện đại có thể viết:

```cpp
#include <iostream>

int main() {
    constexpr double pi = 3.14159;
    double radius = 0.0;

    std::cout << "Enter radius: ";
    std::cin >> radius;

    const double area = pi * radius * radius;
    std::cout << "Radius: " << radius
              << " meters; area: " << area << " sq. meters\n";
}
```

Đọc biểu thức theo thứ tự: phép nhân cùng mức ưu tiên được thực hiện từ trái sang phải, nên `pi * radius * radius` tương đương $(\pi r)r$, tức $\pi r^2$. Không cần gọi hàm lũy thừa cho bình phương. `constexpr` đánh dấu giá trị hằng biết được lúc biên dịch; `const` ngăn thay đổi `area` sau khi khởi tạo. Nếu bán kính cần phần lẻ, `double` giữ được phần lẻ gần đúng. Cặp định dạng `%lf` và địa chỉ `&radius` thuộc cách nhập C; `std::cin >> radius` là cách nhập luồng C++.

### Đổi quãng đường marathon

Công thức là $1.609 \times (26 + 385 / 1760.0)$. Trước hết đổi yard thành dặm; sau đó cộng với số dặm, cuối cùng nhân hệ số đổi sang kilômét. Tính tay, $385/1760 \approx 0.21875$, vì thế tổng dặm xấp xỉ $26.21875$ và quãng đường xấp xỉ $42.15$ kilômét.

Điểm dễ sai nhất là thay `1760.0` bằng `1760`. Khi đó `yards / 1760` là phép chia nguyên vì cả hai toán hạng là `int`; phần lẻ bị bỏ trước khi cộng. Gán kết quả sau cùng vào `double` không thể khôi phục phần đã mất. Có thể viết rõ kiểu bằng `static_cast<double>(yards) / 1760`, hoặc giữ một toán hạng dạng `1760.0`.

## 7. Những lỗi thường gặp

- **Biến và hằng:** `radius` là dữ liệu có thể thay đổi khi nhập; `pi` là giá trị cố định. Hằng giúp mô hình rõ hơn và ngăn thay đổi vô ý.
- **Kiểu biến đích và kiểu phép tính:** `double result = 385 / 1760;` vẫn thực hiện chia nguyên ở vế phải. Kiểu của biến nhận không đổi ngược cách phép chia đã diễn ra.
- **Định dạng và độ chính xác:** yêu cầu in nhiều chữ số không làm giá trị `double` trở nên chính xác tuyệt đối. Định dạng chỉ điều khiển cách hiển thị.
- **Tên đơn vị:** `miles`, `yards` và `kilometers` là các đại lượng khác đơn vị. Cần đổi yard sang dặm trước khi cộng, rồi đổi tổng sang kilômét.
- **C và C++:** `printf/scanf` là hàm thư viện C; `std::cout/std::cin` là luồng C++. Trộn cách định dạng của hai API dễ gây nhầm quy tắc.
- **Hằng macro và hằng có kiểu:** `#define PI 3.14159` là thay thế văn bản của bộ tiền xử lý, còn `constexpr double pi` có kiểu rõ ràng và được kiểm tra như biểu thức C++.

## 8. Câu hỏi ôn tập

### Câu 1

Trong chương trình diện tích hình tròn, kiểu nào phù hợp để lưu bán kính có thể có phần lẻ?

A. `bool`  
B. `double`  
C. `char`  
D. `void`  

**Đáp án:** B. **Giải thích:** `double` biểu diễn số có phần lẻ gần đúng; `bool` là đúng/sai, `char` lưu ký tự, còn `void` không phải kiểu lưu giá trị bán kính.

### Câu 2

Trong biểu thức diện tích $\pi r^2$, cách viết nào biểu diễn đúng phép nhân bán kính với chính nó?

A. `pi + radius + radius`  
B. `pi / radius / radius`  
C. `pi * radius * radius`  
D. `pi - radius * radius`  

**Đáp án:** C. **Giải thích:** C nhân $pi$ với bán kính hai lần. Các lựa chọn còn lại dùng phép cộng, chia hoặc trừ nên không thể hiện công thức diện tích.

### Câu 3

Vì sao biểu thức đổi yard dùng `yards / 1760.0`?

A. Để phép chia có thể giữ phần lẻ trước khi cộng với số dặm.  
B. Để biến `yards` thành chuỗi trước khi tính.  
C. Để làm cho phép chia luôn trả về số nguyên.  
D. Để bỏ qua việc đổi yard sang dặm.  

**Đáp án:** A. **Giải thích:** Toán hạng `1760.0` là số thực nên phép chia có thể giữ phần lẻ. Các lựa chọn B, C, D không đúng với tác dụng của biểu thức.

### Câu 4

Trong C++, thao tác nào phù hợp để đọc bán kính từ đầu vào chuẩn vào biến `radius`?

A. `std::cout >> radius;`  
B. `std::cin << radius;`  
C. `std::printf(radius);`  
D. `std::cin >> radius;`  

**Đáp án:** D. **Giải thích:** Toán tử `>>` với `std::cin` đọc dữ liệu vào biến. `std::cout` dùng để xuất, `std::cin <<` sai chiều, còn `printf` không phải cách đọc dữ liệu.

### Câu 5

Cách nào sau đây có thể thay cho `yards / 1760.0` để phép chia giữ phần lẻ? (chọn nhiều)

A. `static_cast<double>(yards) / 1760`  
B. `yards / 1760` rồi gán vào `double`  
C. `yards / 1760.0`  
D. `static_cast<int>(yards) / 1760`  

**Đáp án:** A, C. **Giải thích:** A chuyển một toán hạng sang `double`, C có sẵn toán hạng số thực. B và D vẫn chia hai số nguyên trước khi lưu kết quả.

### Câu 6

Đúng hay sai: Nếu gán kết quả `385 / 1760` vào biến `double`, phần lẻ bị bỏ trong phép chia nguyên sẽ tự xuất hiện trở lại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phần lẻ đã bị bỏ khi phép chia nguyên được tính. Chuyển kết quả nguyên sang `double` chỉ chuyển giá trị còn lại, không phục hồi thông tin.

### Câu 7

Giả sử chương trình dùng `int miles = 26` và `int yards = 385`. Biểu thức nào cộng đúng phần yard đã đổi sang dặm?

A. `miles + yards * 1760.0`  
B. `miles + yards / 1760.0`  
C. `miles / yards + 1760.0`  
D. `miles - yards / 1760.0`  

**Đáp án:** B. **Giải thích:** Một dặm có 1760 yard nên chia yard cho 1760 để đổi sang dặm rồi cộng. A nhân ngược hệ số, C đổi sai cấu trúc, D trừ thay vì cộng.

### Câu 8

Cách khai báo nào phù hợp nhất cho hệ số $\pi$ cố định trong ví dụ C++?

A. `double pi;` không khởi tạo rồi dùng ngay.  
B. `int pi = 3;` vì pi không thay đổi.  
C. `constexpr double pi = 3.14159;`  
D. `bool pi = true;`  

**Đáp án:** C. **Giải thích:** `constexpr double` có kiểu số thực và biểu thị giá trị cố định biết lúc biên dịch. Biến chưa khởi tạo không có giá trị xác định, `int` làm mất phần lẻ, còn `bool` chỉ nhận đúng/sai.

### Câu 9

Đúng hay sai: Trong biểu thức `1.609 * (miles + yards / 1760.0)`, dấu ngoặc gom phép cộng số dặm ban đầu với phần yard đã đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dấu ngoặc làm rõ tổng số dặm trước khi nhân với hệ số đổi sang kilômét. Phép chia bên trong ngoặc có ưu tiên cao hơn phép cộng.

### Câu 10

Giả sử Mai chuyển chương trình từ `printf` sang `std::cout`. Cách nào trình bày kết quả cùng nhãn đơn vị hợp lý?

A. `std::cout << kilometers << " kilometers.\n";`  
B. `std::cin >> kilometers << " kilometers.\n";`  
C. `std::cout >> " kilometers.";`  
D. `std::cin << kilometers;`  

**Đáp án:** A. **Giải thích:** `std::cout` kết hợp toán tử `<<` để xuất giá trị và chuỗi. Các lựa chọn còn lại dùng sai luồng hoặc chiều toán tử.

### Câu 11

Tự luận ngắn: Vì sao trong công thức quãng đường phải cộng số dặm với yard đã đổi sang dặm, thay vì cộng trực tiếp 26 và 385?

**Đáp án:** Hai số ban đầu khác đơn vị nên không thể cộng trực tiếp có ý nghĩa. Cần đổi 385 yard sang dặm rồi mới cộng với 26 dặm.

### Câu 12

Tự luận ngắn: Nêu hai khác biệt giữa `scanf/printf` trong ví dụ C và `std::cin/std::cout` trong C++.

**Đáp án:** `scanf/printf` là hàm nhập xuất kiểu C và thường dùng chuỗi định dạng như `%lf`. `std::cin/std::cout` là luồng C++, dùng toán tử `>>` để nhập và `<<` để xuất.

## 9. Tóm tắt kiến thức

- Chọn kiểu dữ liệu theo bản chất giá trị: `int` cho số nguyên và `double` cho giá trị có phần lẻ gần đúng.
- Dùng biến cho dữ liệu thay đổi, dùng hằng có kiểu cho giá trị cố định.
- Biểu thức được tính theo ưu tiên toán tử và dấu ngoặc; hãy kiểm tra từng bước và đơn vị.
- Phép chia nguyên có thể bỏ phần lẻ; muốn giữ phần lẻ, ít nhất một toán hạng phải có kiểu số thực.
- Gán kết quả vào `double` không sửa được phần lẻ đã mất trong phép tính trước đó.
- Dùng `std::cin` và `std::cout` cho nhập xuất luồng C++; định dạng hiển thị không đồng nghĩa với độ chính xác tuyệt đối.

## 10. Bài học tiếp theo

Tiếp tục với [Rẽ nhánh, vòng lặp và xử lý tình huống](../04-dieu-khien-ham-va-mo-hinh-lop/01-re-nhanh-vong-lap-va-xu-ly-tinh-huong.md) để dùng điều kiện và vòng lặp điều khiển luồng chương trình.
