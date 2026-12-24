---
id: "cpp--13"
title: "Kiểu dữ liệu, biến và hằng trong C++"
description: "Bạn sẽ chọn kiểu dữ liệu, khai báo biến và dùng hằng phù hợp để biểu diễn dữ liệu an toàn, rõ ràng trong C++."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "kieu-du-lieu", "bien-va-hang"]
objectives:
  - "Giải thích kiểu dữ liệu, biến, phạm vi và thời gian sống của biến cục bộ."
  - "So sánh các kiểu số nguyên, số thực, bool và char để chọn kiểu phù hợp."
  - "Vận dụng auto, const, constexpr và khởi tạo bằng ngoặc nhọn trong mã C++."
  - "Nhận diện chuyển kiểu tường minh và nguy cơ mất dữ liệu hoặc tràn số."
prerequisites:
  - "Bài trước: Phân tích phép tính quãng đường và độ chính xác số"
assessment: true
---

# Kiểu dữ liệu, biến và hằng trong C++
> [!SUMMARY] Tóm tắt nhanh
> Kiểu dữ liệu quyết định cách một giá trị được biểu diễn và những phép toán có ý nghĩa với nó; biến đặt tên cho dữ liệu để chương trình sử dụng. Chọn kiểu và cách khởi tạo đúng giúp mã dễ đọc, hạn chế mất dữ liệu và tránh lỗi khó tìm.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở các ví dụ trước, chương trình dùng bán kính để tính diện tích hình tròn và đổi quãng đường marathon sang kilômét. Những phép tính ấy chỉ đáng tin khi dữ liệu được lưu bằng kiểu phù hợp và được khởi tạo rõ ràng. Bài này nối tiếp việc phân tích độ chính xác số, tập trung vào cách C++ hiện đại khai báo, khởi tạo và giới hạn dữ liệu. Đây là nền để học nhập xuất, biểu thức, hàm và các kiểu dữ liệu phức tạp hơn.

## 2. Mục tiêu học tập
- [ ] Giải thích kiểu dữ liệu, phạm vi và thời gian sống của biến cục bộ.
- [ ] So sánh các kiểu số nguyên, số thực, `bool` và `char` để chọn kiểu phù hợp.
- [ ] Vận dụng `auto`, `const`, `constexpr` và khởi tạo bằng ngoặc nhọn.
- [ ] Nhận diện chuyển kiểu tường minh và nguy cơ mất dữ liệu hoặc tràn số.

## 3. Kiến thức cần chuẩn bị
Đọc [Phân tích phép tính quãng đường và độ chính xác số](./02-phan-tich-phep-tinh-quang-duong-va-do-chinh-xac-so.md). Cần nhớ rằng biểu thức số nguyên và số thực có thể cho kết quả khác nhau; chẳng hạn chia hai số nguyên không tự tạo ra phần thập phân. Một biến phải được khai báo trước khi dùng.

## 4. Thử đoán trước
1. Nếu `yards` và `1760` đều là số nguyên, biểu thức `yards / 1760` có giữ phần lẻ không?
2. Nếu một biến không đổi sau khi khởi tạo, từ khóa nào thể hiện ý định đó?
3. Một biến khai báo bên trong hàm còn dùng được sau khi hàm kết thúc không?

## 5. Kiến thức cốt lõi

### 5.1. Kiểu dữ liệu và biến
**Data type** (kiểu dữ liệu) mô tả tập giá trị mà một đối tượng có thể giữ, cách giá trị được biểu diễn và các thao tác phù hợp. **Variable** (biến) là một đối tượng có tên, có kiểu và có thể nhận giá trị mới trong giới hạn kiểu đó.

Khai báo `double radius{0.0};` tạo một biến tên `radius` kiểu `double` và khởi tạo nó bằng không. So với đó, `const double pi{3.14159};` tạo đối tượng không thể gán lại sau khởi tạo. Một chương trình C++ thường biểu diễn ý tưởng tương tự chương trình C tính diện tích bằng các biến `radius`, `area` và hằng số pi, nhưng khuyến khích khởi tạo trực tiếp và dùng hằng có kiểu thay cho macro.

### 5.2. Các nhóm kiểu thường gặp

| Nhóm | Ví dụ | Dùng khi | Lưu ý |
|---|---|---|---|
| Số nguyên | `int`, `long long` | Đếm, chỉ số, số lượng nguyên | Miền giá trị phụ thuộc kiểu và nền tảng; không chứa phần lẻ |
| Số thực | `float`, `double` | Đại lượng có phần thập phân như bán kính, quãng đường | Biểu diễn gần đúng; `double` thường là lựa chọn mặc định |
| Logic | `bool` | Trạng thái đúng/sai | Chỉ có `true` hoặc `false` |
| Ký tự | `char` | Một đơn vị ký tự theo mã hóa/biểu diễn của chương trình | Không đồng nghĩa với một chuỗi văn bản bất kỳ |

Chọn kiểu dựa trên ý nghĩa dữ liệu, miền giá trị cần hỗ trợ và độ chính xác cần thiết. `int` hợp với số lượng nhỏ hoặc vừa; nếu miền giá trị có thể lớn, cân nhắc `long long`. Với phép đo thực tế như quãng đường, `double` thường thích hợp hơn số nguyên. `bool` diễn tả trạng thái rõ hơn việc quy ước số 0 và 1. `char` dùng cho ký tự đơn, còn văn bản nhiều ký tự thường cần `std::string`.

### 5.3. Phạm vi và thời gian sống
**Scope** (phạm vi) xác định nơi một tên có thể được truy cập trong mã nguồn. **Lifetime** (thời gian sống) là khoảng thời gian đối tượng tồn tại. Biến cục bộ khai báo trong một khối `{}` chỉ được truy cập trong phạm vi đó; đối tượng cục bộ thông thường tồn tại từ khi khởi tạo đến khi luồng thực thi rời khối.

```mermaid
flowchart TD
    A["Bắt đầu khối"] --> B["Khởi tạo biến cục bộ"]
    B --> C["Dùng biến trong phạm vi"]
    C --> D["Rời khối"]
    D --> E["Đối tượng kết thúc thời gian sống"]
```

### 5.4. `auto` và kiểu được suy luận
**Type deduction** (suy luận kiểu) cho phép trình biên dịch xác định kiểu từ biểu thức khởi tạo. Với `auto distance{42.0};`, kiểu được suy luận là kiểu số thực tương ứng với biểu thức, thường là `double` nếu literal là `42.0`. `auto` giúp tránh lặp lại kiểu dài, nhưng không làm biến trở thành “không có kiểu”: kiểu vẫn được xác định lúc biên dịch và không tự đổi về sau.

### 5.5. `const`, `constexpr` và ngoặc nhọn
`const` đánh dấu đối tượng không thể bị gán lại sau khi khởi tạo. `constexpr` yêu cầu giá trị có thể được xác định trong thời gian biên dịch khi ngữ cảnh cho phép; thích hợp với hằng số như hệ số chuyển đổi cố định. Dùng khởi tạo ngoặc nhọn, ví dụ `int count{3};`, giúp trình biên dịch từ chối một số chuyển đổi có nguy cơ làm mất dữ liệu, như đưa số thực không nguyên vào số nguyên.

### 5.6. Chuyển kiểu và tràn số
**Type conversion** (chuyển kiểu) xảy ra khi giá trị được đổi sang kiểu khác. Chuyển kiểu tường minh có thể viết `static_cast<double>(yards)`, giúp ý định hiện rõ. Chuyển từ số thực sang số nguyên bỏ phần lẻ; chuyển sang kiểu có miền biểu diễn không đủ có thể làm mất dữ liệu. **Overflow** (tràn số) xảy ra khi phép tính số nguyên vượt miền biểu diễn của kiểu; tràn số nguyên có dấu là hành vi không xác định trong C++, nên phải thiết kế miền giá trị và phép tính để tránh.

## 6. Giải thích chi tiết
Trong chương trình marathon, `miles` và `yards` là số đếm nguyên, còn `kilometers` có thể có phần lẻ. Biểu thức `yards / 1760` nếu cả hai toán hạng là số nguyên sẽ chia nguyên trước khi kết quả được nhân. Viết `1760.0` khiến phép chia có toán hạng số thực, hoặc chuyển đổi tường minh một toán hạng, để phần lẻ được giữ trong phép tính. C++ phân biệt kiểu ngay trong biểu thức, vì vậy cần nhìn kiểu của từng toán hạng chứ không chỉ kiểu biến nhận kết quả.

Khởi tạo khác với gán: khởi tạo tạo đối tượng và giá trị ban đầu; gán thay giá trị của đối tượng đã tồn tại. Dùng `{}` ngay khi khai báo khiến trạng thái ban đầu hiển thị rõ và bắt được nhiều trường hợp thu hẹp kiểu. Ví dụ `int n{3.7};` bị từ chối vì có thể mất phần thập phân, trong khi `int n = 3.7;` có thể cho cảnh báo tùy trình biên dịch và chuyển thành số nguyên.

```cpp
#include <iostream>

int main() {
    constexpr double kilometers_per_mile{1.609};
    const int miles{26};
    const int yards{385};
    const double kilometers{
        kilometers_per_mile * (miles + yards / 1760.0)
    };
    std::cout << kilometers << '\n';
}
```

Đoạn mã giữ số dặm và yard dưới dạng số nguyên, đồng thời đưa phép chia sang số thực. Hằng `kilometers_per_mile` không đổi và là giá trị phù hợp để khai báo `constexpr`. `kilometers` cũng không đổi sau khi được tính nên khai báo `const`.

> [!TIP] Chọn kiểu
> Bắt đầu từ ý nghĩa: số lần là số nguyên, trạng thái là `bool`, phép đo có phần lẻ thường là `double`. Sau đó kiểm tra miền giá trị và độ chính xác thực sự cần.

> [!WARNING] Tràn số
> Không giả định phép tính an toàn chỉ vì biến kết quả có kiểu rộng hơn. Phép tính có thể tràn ngay ở bước trung gian nếu các toán hạng vẫn là kiểu hẹp; hãy chuyển kiểu trước phép toán hoặc chọn kiểu toán hạng phù hợp.

> [!NOTE] Hằng và macro
> `constexpr double pi{3.14159};` có kiểu và tuân theo phạm vi C++. Macro `#define PI 3.14159` của C chỉ thay văn bản trước khi biên dịch, không có kiểu như một đối tượng C++.

## 7. Ví dụ minh họa
Giả sử cần chuyển quãng đường 26 dặm và 385 yard sang kilômét như ví dụ vận động viên. Ta chọn `int` cho hai số đếm vì chúng là lượng nguyên, chọn `double` cho kết quả vì có thể có phần lẻ, và khai báo hệ số `1.609` là `constexpr double`.

1. Khởi tạo `miles` và `yards` bằng ngoặc nhọn để giá trị ban đầu rõ ràng.
2. Dùng `yards / 1760.0` để phép chia giữ phần lẻ thay vì chia nguyên.
3. Nhân tổng số dặm tương đương với `1.609`; lưu kết quả vào `const double kilometers` vì phép tính đã hoàn tất và kết quả không cần thay đổi.
4. Nếu cần hiển thị, `std::cout` sẽ được học chi tiết trong bài nhập xuất kế tiếp.

Trong ví dụ C tính diện tích, bán kính và diện tích đều dùng `double`, hợp lý vì diện tích thường có phần thập phân. Có thể chuyển `#define PI` thành `constexpr double pi{3.14159};` để hằng có kiểu và phạm vi dễ kiểm soát hơn.

## 8. Thực hành
Viết chương trình C++ khai báo số giờ nguyên `hours`, số phút nguyên `minutes`, và biến `total_hours` kiểu số thực. Tính tổng giờ với phần phút được đổi theo tỉ lệ 60 phút mỗi giờ. Dùng `constexpr` cho hệ số đổi, `const` cho dữ liệu đầu vào và ngoặc nhọn khi khởi tạo. Chưa cần nhập xuất.

- [ ] Chọn kiểu phù hợp cho từng đại lượng.
- [ ] Đảm bảo phép chia giữ phần thập phân.
- [ ] Không có chuyển kiểu thu hẹp ngoài ý muốn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
constexpr double minutes_per_hour{60.0};
const int hours{2};
const int minutes{30};
const double total_hours{
    hours + minutes / minutes_per_hour
};
```

`minutes_per_hour` là số thực nên phép chia giữ phần lẻ. `total_hours` được khởi tạo sau khi biểu thức tính xong và không cần gán lại.
</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểu dữ liệu với giá trị** — `int` là kiểu, còn `26` là một giá trị thuộc kiểu số nguyên.
- **Nhầm phạm vi với thời gian sống** — phạm vi nói tên dùng ở đâu; thời gian sống nói đối tượng tồn tại đến khi nào.
- **Nhầm `const` với `constexpr`** — `const` cấm gán lại; `constexpr` còn yêu cầu giá trị có thể dùng như hằng thời gian biên dịch khi điều kiện phù hợp.
- **Nhầm ép kiểu tường minh với bảo toàn dữ liệu** — `static_cast<int>(3.9)` thể hiện rõ việc chuyển kiểu nhưng vẫn bỏ phần lẻ.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích kiểu dữ liệu quyết định điều gì về giá trị và phép toán.
2. Hãy nêu khác biệt giữa phạm vi và thời gian sống của biến cục bộ.
3. Hãy nói khi nào bạn chọn `int`, `double`, `bool` và `char`.
4. Hãy giải thích vì sao ngoặc nhọn và `static_cast` làm ý định chuyển kiểu rõ hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Biến nào phù hợp nhất để lưu trạng thái “đã hoàn tất”?

A. `char`  
B. `double`  
C. `bool`  
D. `long long`  

**Đáp án:** C. **Giải thích:** `bool` biểu diễn đúng/sai trực tiếp; các kiểu còn lại lưu ký tự hoặc số.

### Câu 2

Vì sao biểu thức `385 / 1760` không giữ phần thập phân nếu cả hai toán hạng là số nguyên?

A. Phép chia số nguyên loại bỏ phần lẻ.  
B. `int` tự làm tròn lên.  
C. C++ chuyển mọi kết quả thành `bool`.  
D. Phép chia chỉ dùng được với hằng số.  

**Đáp án:** A. **Giải thích:** Hai toán hạng nguyên dẫn đến phép chia nguyên; dùng toán hạng số thực nếu cần phần lẻ.

### Câu 3

Chọn mọi phát biểu đúng về `const` và `constexpr` (chọn nhiều).

A. `const` cấm gán lại đối tượng sau khởi tạo.  
B. `constexpr` có thể dùng cho hằng số xác định lúc biên dịch.  
C. `const` luôn có nghĩa là đối tượng được cấp phát động.  
D. `constexpr` biến mọi phép tính thành số thực.  

**Đáp án:** A, B. **Giải thích:** A và B mô tả đúng; `const` không quyết định cấp phát, còn `constexpr` không đổi kiểu phép tính.

### Câu 4

Đúng hay sai: biến cục bộ khai báo trong một khối có thể được truy cập sau khi luồng thực thi đã rời khối đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên biến nằm ngoài phạm vi và đối tượng cục bộ thông thường đã kết thúc thời gian sống.

### Câu 5

Khai báo nào dùng suy luận kiểu cho biến khởi tạo bằng giá trị số thực `2.5`?

A. `auto ratio{2.5};`  
B. `bool ratio{2.5};`  
C. `char ratio{2.5};`  
D. `int ratio{2.5};`  

**Đáp án:** A. **Giải thích:** `auto` suy luận kiểu từ biểu thức; các lựa chọn còn lại khai báo kiểu khác và ngoặc nhọn từ chối một số chuyển đổi thu hẹp.

### Câu 6

Điều gì xảy ra khi viết `int count{3.8};`?

A. `count` nhận giá trị 3.8.  
B. Trình biên dịch từ chối khởi tạo thu hẹp.  
C. `count` tự đổi thành `double`.  
D. Giá trị được làm tròn thành 4.  

**Đáp án:** B. **Giải thích:** Khởi tạo ngoặc nhọn không cho phép chuyển số thực không nguyên sang số nguyên theo cách có thể làm mất dữ liệu.

### Câu 7

Vì sao tràn số nguyên có dấu cần được tránh trong C++?

**Đáp án:** Tràn số nguyên có dấu là hành vi không xác định. Cần chọn kiểu và tổ chức phép tính sao cho mọi giá trị trung gian nằm trong miền biểu diễn.

## 12. Tóm tắt kiến thức
- Kiểu dữ liệu xác định cách lưu trữ, miền giá trị và phép toán phù hợp.
- Biến cục bộ có phạm vi trong khối; thời gian sống thường kết thúc khi rời khối.
- `auto` suy luận kiểu lúc biên dịch; `const` cấm gán lại và `constexpr` dành cho giá trị hằng thời gian biên dịch.
- Khởi tạo ngoặc nhọn giúp phát hiện chuyển đổi thu hẹp.
- Dùng số thực khi cần phần lẻ và tránh tràn trong mọi phép tính trung gian.

## 13. Tài liệu tham khảo
- Lập trình C++ hiện đại từ nền tảng đến thực hành
- The C++ Programming Language
- C++ Core Guidelines

## 14. Bài học tiếp theo
Đọc [Nhập xuất và định dạng với iostream](./04-nhap-xuat-va-dinh-dang-voi-iostream.md) để đưa dữ liệu vào chương trình và trình bày kết quả có định dạng.
