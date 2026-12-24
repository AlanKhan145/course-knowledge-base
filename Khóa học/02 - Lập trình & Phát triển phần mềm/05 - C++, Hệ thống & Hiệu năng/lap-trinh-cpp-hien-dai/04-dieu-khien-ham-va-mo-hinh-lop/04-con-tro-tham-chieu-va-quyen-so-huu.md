---
id: "cpp--20"
title: "Con trỏ, tham chiếu và quyền sở hữu"
description: "Giải thích cách dùng con trỏ và tham chiếu an toàn, nhận diện lỗi vòng đời, và chọn cách quản lý quyền sở hữu phù hợp trong C++."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "con-tro", "quan-ly-bo-nho"]
objectives:
  - "Giải thích địa chỉ, phép giải tham chiếu và nullptr trong C++."
  - "So sánh con trỏ với tham chiếu và chọn cách truyền dữ liệu phù hợp."
  - "Nhận diện con trỏ treo, truy cập null và truy cập ngoài phạm vi."
  - "Vận dụng nguyên tắc quyền sở hữu để hạn chế cấp phát thô không cần thiết."
prerequisites:
  - "Mảng, std::array và std::vector"
assessment: true
---

# Con trỏ, tham chiếu và quyền sở hữu
> [!SUMMARY] Tóm tắt nhanh
> Con trỏ và tham chiếu cho phép làm việc với một đối tượng mà không nhất thiết tạo bản sao. Hiểu địa chỉ và vòng đời giúp tránh truy cập sai bộ nhớ, đồng thời chọn cách sở hữu tài nguyên an toàn.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong bài [Mảng, std::array và std::vector](./03-mang-std-array-va-std-vector.md), bạn đã làm việc với nhiều phần tử được lưu liên tiếp và truy cập qua chỉ số. Con trỏ mở ra một cách nhìn khác: một biến có thể giữ địa chỉ của đối tượng khác. Tham chiếu cũng cho phép truy cập đối tượng qua một tên khác, nhưng có những quy tắc khác con trỏ. Cả hai đều hữu ích trong hàm và cấu trúc dữ liệu, song chỉ an toàn khi đối tượng được trỏ tới còn tồn tại và việc truy cập nằm trong phạm vi hợp lệ.

## 2. Mục tiêu học tập
- [ ] Giải thích địa chỉ, phép giải tham chiếu và `nullptr` trong C++.
- [ ] So sánh con trỏ với tham chiếu và chọn cách truyền dữ liệu phù hợp.
- [ ] Nhận diện con trỏ treo, truy cập null và truy cập ngoài phạm vi.
- [ ] Vận dụng nguyên tắc quyền sở hữu để hạn chế cấp phát thô không cần thiết.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Mảng, std::array và std::vector](./03-mang-std-array-va-std-vector.md). Cần nhớ biến có kiểu, có giá trị và tồn tại trong một khoảng thời gian; container như `std::vector` quản lý tập hợp phần tử và kích thước của nó.

## 4. Thử đoán trước
1. Nếu một hàm cần sửa trực tiếp số lượng trong biến của bên gọi, nên nhận tham số kiểu gì?
2. Một con trỏ không trỏ tới đối tượng hợp lệ có thể được giải tham chiếu không?
3. Nếu lưu địa chỉ của phần tử vector rồi vector tăng kích thước, địa chỉ đó có chắc còn dùng được không?

## 5. Kiến thức cốt lõi

### 5.1. Địa chỉ và con trỏ
**Address** (địa chỉ) xác định vị trí của một đối tượng trong bộ nhớ khi đối tượng còn tồn tại. Toán tử `&` lấy địa chỉ của biến. **Pointer** (con trỏ) là một biến có kiểu, dùng để lưu địa chỉ của một đối tượng phù hợp.

```cpp
int score = 7;
int* address = &score;
```

`address` có kiểu con trỏ tới `int`; `&score` là địa chỉ của `score`. Cách viết `int*` nhấn mạnh rằng biến con trỏ giữ địa chỉ một số nguyên. Giá trị bên trong `address` không phải bản sao của `score`.

### 5.2. Giải tham chiếu và nullptr
Toán tử `*` khi dùng với con trỏ là phép **dereference** (giải tham chiếu): truy cập đối tượng tại địa chỉ mà con trỏ đang giữ. Vì vậy `*address = 9;` sửa chính biến `score`.

Con trỏ có thể không trỏ tới đối tượng nào. Giá trị rỗng chuẩn để biểu diễn trạng thái đó là `nullptr`:

```cpp
int* maybe_score = nullptr;
if (maybe_score != nullptr) {
    *maybe_score = 9;
}
```

Kiểm tra điều kiện trước khi giải tham chiếu. `nullptr` không phải địa chỉ có thể đọc hoặc ghi; `*maybe_score` khi nó còn null gây hành vi không xác định.

### 5.3. Tham chiếu
**Reference** (tham chiếu) là tên khác gắn với một đối tượng đã có. Khai báo `int& alias = score;` tạo tham chiếu tới `score`; đọc hoặc ghi `alias` thực chất là đọc hoặc ghi `score`. Tham chiếu phải được khởi tạo khi khai báo và không thể đổi sang làm bí danh của đối tượng khác.

```cpp
void add_one(int& value) {
    ++value;
}
```

Hàm nhận tham chiếu có thể sửa biến bên gọi mà không tạo bản sao. Với `const int&`, hàm có thể đọc đối tượng qua tham chiếu nhưng không sửa nó qua tên tham chiếu đó.

### 5.4. So sánh con trỏ và tham chiếu

| Đặc điểm | Con trỏ | Tham chiếu |
|---|---|---|
| Có thể không gắn với đối tượng | Có, dùng `nullptr` | Không theo cách dùng thông thường |
| Có thể trỏ/gắn sang đối tượng khác sau khi khai báo | Có thể gán địa chỉ khác | Không; vẫn là bí danh ban đầu |
| Cú pháp truy cập đối tượng | `*p` hoặc `p->member` | Dùng như biến thường |
| Thường hợp phù hợp | Tùy chọn, duyệt vùng nhớ, giao diện cần biểu diễn vắng mặt | Tham số bắt buộc, bí danh rõ ràng |

Sơ đồ luồng quyết định đơn giản:

```mermaid
flowchart TD
    A["Cần truy cập đối tượng hiện có"] --> B["Đối tượng có thể vắng mặt"]
    B -->|"Có"| C["Con trỏ và kiểm tra nullptr"]
    B -->|"Không"| D["Tham chiếu nếu cần bí danh"]
    D --> E["Giá trị nhỏ chỉ đọc: cân nhắc truyền bằng giá trị"]
```

### 5.5. Phép toán con trỏ và phạm vi
Với mảng hoặc vùng phần tử liên tiếp, tăng con trỏ một đơn vị đưa nó tới phần tử kế tiếp theo kiểu đang trỏ tới, không phải tăng địa chỉ bằng một byte. Có thể so sánh hoặc trừ hai con trỏ trong cùng một mảng (hoặc vị trí ngay sau phần tử cuối); trừ cho kết quả khoảng cách theo số phần tử. Không được cộng trừ tùy tiện để tạo địa chỉ ngoài vùng hợp lệ.

`std::vector` có thể thay đổi vùng lưu trữ khi thêm phần tử. Khi điều đó xảy ra, con trỏ, tham chiếu và iterator tới phần tử cũ có thể bị vô hiệu hóa. Đừng giữ địa chỉ rồi giả định nó luôn sống lâu hơn container hay không đổi sau thao tác làm container tái cấp phát.

## 6. Giải thích chi tiết

### 6.1. Con trỏ không đồng nghĩa với quyền sở hữu
Có địa chỉ của một đối tượng không có nghĩa là bạn sở hữu đối tượng đó hoặc được phép xóa nó. **Ownership** (quyền sở hữu) nói về trách nhiệm quản lý vòng đời tài nguyên: ai giữ trách nhiệm để tài nguyên được giải phóng đúng lúc. Một con trỏ thường có thể chỉ là con trỏ quan sát, tức dùng tạm để truy cập đối tượng do biến hoặc container khác sở hữu.

Trong C++ hiện đại, ưu tiên biến cục bộ, `std::array`, `std::vector` và các kiểu quản lý tài nguyên có vòng đời tự động. Chúng giúp tài nguyên được thu hồi khi chủ sở hữu kết thúc vòng đời. Chỉ dùng `new`/`delete` trực tiếp khi thiết kế đặc biệt thực sự đòi hỏi; cấp phát thô không cần thiết dễ gây rò rỉ, giải phóng hai lần hoặc dùng sau khi giải phóng. Sẽ học sâu hơn về RAII và con trỏ sở hữu ở bài quản lý tài nguyên.

> [!TIP] Chọn kiểu tham số
> Muốn hàm sửa một đối tượng bắt buộc: thường dùng `T&`. Muốn đọc một đối tượng lớn bắt buộc: cân nhắc `const T&`. Muốn biểu diễn đối tượng có thể không tồn tại: con trỏ với hợp đồng kiểm tra rõ ràng là một lựa chọn.

> [!WARNING] Địa chỉ hết hạn
> Không trả về địa chỉ hoặc tham chiếu tới biến cục bộ sắp kết thúc vòng đời. Đối tượng đó không còn tồn tại sau khi hàm trả về, nên địa chỉ lưu lại trở thành con trỏ treo.

> [!NOTE] Phạm vi phần tử
> Với mảng `a` có `n` phần tử, `a + n` là vị trí ngay sau phần tử cuối và có thể dùng làm mốc kết thúc, nhưng không được giải tham chiếu nó. Truy cập `a[n]` là vượt phạm vi.

### 6.2. Ba lỗi cần phân biệt
**Null pointer** là con trỏ mang `nullptr` nhưng bị giải tham chiếu. **Dangling pointer** (con trỏ treo) là con trỏ từng trỏ tới đối tượng, nhưng đối tượng đã hết vòng đời hoặc vùng nhớ đã được giải phóng. **Out-of-bounds access** (truy cập ngoài phạm vi) là truy cập vị trí nằm ngoài vùng phần tử hợp lệ, kể cả khi con trỏ không null.

Các lỗi này không nhất thiết tạo ra thông báo dễ hiểu. Trong C++, hành vi không xác định có thể biểu hiện khác nhau giữa lần chạy, cấu hình hoặc trình biên dịch; chương trình không được dựa vào kết quả tình cờ.

## 7. Ví dụ minh họa
Giả sử một hàm cần tăng số lượt hoàn thành do bên gọi lưu trữ. Tham chiếu phù hợp vì đối tượng luôn có mặt và hàm cần sửa nó:

```cpp
#include <iostream>

void increment(int& count) {
    ++count;
}

int main() {
    int completed = 3;
    increment(completed);
    std::cout << completed << '\n';
}
```

Từng bước: `completed` là đối tượng sống trong `main`; khi gọi hàm, `count` trở thành bí danh của nó; phép `++count` vì vậy sửa `completed`. Nếu hàm cần tùy chọn không sửa gì khi thiếu đối tượng, có thể biểu diễn bằng con trỏ:

```cpp
void increment_if_present(int* count) {
    if (count != nullptr) {
        ++(*count);
    }
}
```

Bên gọi truyền `&completed` khi có đối tượng, hoặc `nullptr` khi không có. Kiểm tra null diễn tả đúng nhánh vắng mặt. Cách này không chuyển quyền sở hữu; nó chỉ cho hàm khả năng truy cập tạm thời.

## 8. Thực hành
Viết chương trình có biến `int temperature = 18;` và hai hàm: một hàm tăng giá trị qua tham chiếu, một hàm in giá trị nếu nhận được con trỏ khác null. Trong `main`, gọi hàm tham chiếu, gọi hàm con trỏ với địa chỉ biến, rồi gọi hàm con trỏ với `nullptr`.

- [ ] Khai báo tham số sửa dữ liệu bằng `int&`.
- [ ] Dùng `int*` cho tham số có thể vắng mặt.
- [ ] Kiểm tra `nullptr` trước khi dùng `*`.
- [ ] Không cấp phát động cho biến nhiệt độ này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

void raise(int& value) {
    ++value;
}

void print_if_present(const int* value) {
    if (value != nullptr) {
        std::cout << *value << '\n';
    }
}

int main() {
    int temperature = 18;
    raise(temperature);
    print_if_present(&temperature);
    print_if_present(nullptr);
}
```

Hàm `raise` dùng tham chiếu vì giá trị bắt buộc tồn tại và cần sửa. Hàm in nhận con trỏ tới `const int` vì có trường hợp không có dữ liệu và hàm chỉ đọc.
</details>

## 9. Những lỗi thường gặp
- **Nhầm `&` lấy địa chỉ với `&` khai báo tham chiếu** — trong `&x` là toán tử lấy địa chỉ; trong `int& r` là phần khai báo kiểu tham chiếu.
- **Nhầm con trỏ null với con trỏ treo** — null biểu diễn không trỏ tới đối tượng; con trỏ treo giữ địa chỉ của đối tượng đã hết vòng đời.
- **Nhầm `a + n` với phần tử cuối** — đây là vị trí sau phần tử cuối, chỉ làm mốc, không được giải tham chiếu.
- **Nhầm truy cập được với sở hữu** — có thể đọc qua con trỏ quan sát nhưng không vì thế mà được giải phóng đối tượng.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả địa chỉ bằng một ví dụ biến cụ thể.
2. Khi nào tham chiếu rõ ý hơn con trỏ? Khi nào con trỏ tiện hơn?
3. Vì sao phải kiểm tra `nullptr` trước khi giải tham chiếu?
4. Hãy nêu một cách dùng `std::vector` có thể làm địa chỉ phần tử cũ mất hiệu lực.

## 11. Câu hỏi ôn tập

### Câu 1
Biến `int* p = &x;` thể hiện điều gì?

A. `p` là bản sao độc lập của `x`  
B. `p` lưu địa chỉ của `x`  
C. `p` là tham chiếu không thể đổi  
D. `p` tự động sở hữu và xóa `x`  

**Đáp án:** B. **Giải thích:** `&x` lấy địa chỉ của `x`, và con trỏ `p` lưu địa chỉ đó; nó không tự tạo bản sao hay quyền sở hữu.

### Câu 2
Khi nào giải tham chiếu một con trỏ là hợp lệ?

A. Khi con trỏ đã được khởi tạo bằng `nullptr`  
B. Khi con trỏ có bất kỳ giá trị số nào  
C. Khi nó trỏ tới đối tượng còn sống, đúng kiểu và còn trong phạm vi hợp lệ  
D. Chỉ khi con trỏ là biến toàn cục  

**Đáp án:** C. **Giải thích:** Cần địa chỉ hợp lệ của đối tượng còn tồn tại; null, địa chỉ tùy ý hoặc đối tượng hết vòng đời đều không thỏa điều kiện.

### Câu 3
Phát biểu nào đúng về tham chiếu trong cách dùng thông thường của C++?

A. Phải khởi tạo khi khai báo và không thể gắn sang đối tượng khác về sau  
B. Luôn có thể rỗng như con trỏ  
C. Cần dùng `*r` để đọc đối tượng  
D. Có thể đổi đối tượng đích bằng phép gán tham chiếu  

**Đáp án:** A. **Giải thích:** Tham chiếu được gắn với đối tượng khi khởi tạo; cú pháp dùng nó như biến thường, không như con trỏ.

### Câu 4
Phát biểu nào về truy cập mảng qua con trỏ là đúng? (chọn nhiều)

A. Có thể giải tham chiếu vị trí ngay sau phần tử cuối  
B. Tăng `int*` một đơn vị tương ứng phần tử `int` kế tiếp  
C. Trừ hai con trỏ tới phần tử trong cùng một mảng cho khoảng cách theo số phần tử  
D. Truy cập chỉ số bằng kích thước mảng là hợp lệ  

**Đáp án:** B, C. **Giải thích:** Con trỏ tăng theo đơn vị phần tử, và trừ hai con trỏ trong cùng một mảng cho khoảng cách theo số phần tử. Vị trí sau cuối chỉ làm mốc; không được giải tham chiếu.

### Câu 5
Đúng hay sai: Một con trỏ không null luôn an toàn để giải tham chiếu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Con trỏ khác null vẫn có thể treo, sai kiểu, hoặc trỏ ngoài phạm vi hợp lệ.

### Câu 6
Giả sử một hàm cần sửa một đối tượng `int` luôn được bên gọi cung cấp. Lựa chọn nào thường biểu đạt ý định tốt nhất?

A. `int value`  
B. `const int& value`  
C. `int* value` nhưng không kiểm tra null  
D. `int& value`  

**Đáp án:** D. **Giải thích:** Tham chiếu không hằng biểu đạt đối tượng bắt buộc và cho phép sửa trực tiếp; truyền giá trị chỉ sửa bản sao, còn tham chiếu hằng không cho sửa.

### Câu 7
Vì sao nên tránh `new` và `delete` trực tiếp khi không cần thiết?

**Đáp án:** Cấp phát thô buộc lập trình viên tự bảo đảm giải phóng đúng lúc và đúng một lần. Biến cục bộ, container và kiểu quản lý tài nguyên tự động giảm nguy cơ rò rỉ, giải phóng hai lần và dùng sau khi giải phóng.

## 12. Tóm tắt kiến thức
- Con trỏ lưu địa chỉ; `&` lấy địa chỉ và `*` giải tham chiếu.
- `nullptr` biểu diễn con trỏ không trỏ tới đối tượng; phải kiểm tra trước khi truy cập.
- Tham chiếu là bí danh bắt buộc gắn với đối tượng, còn con trỏ có thể biểu diễn trạng thái vắng mặt.
- Con trỏ treo, null và vượt phạm vi là các lỗi khác nhau nhưng đều có thể dẫn tới hành vi không xác định.
- Quyền truy cập không đồng nghĩa quyền sở hữu; ưu tiên quản lý vòng đời tự động và tránh cấp phát thô không cần thiết.

## 13. Tài liệu tham khảo
- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines: Pointers and References
- C++ draft standard: expressions, pointer arithmetic, object lifetime

## 14. Bài học tiếp theo
Tiếp tục với [Lớp, đối tượng và đóng gói](./05-lop-doi-tuong-va-dong-goi.md) để tổ chức dữ liệu cùng các thao tác liên quan trong một kiểu do bạn thiết kế.
