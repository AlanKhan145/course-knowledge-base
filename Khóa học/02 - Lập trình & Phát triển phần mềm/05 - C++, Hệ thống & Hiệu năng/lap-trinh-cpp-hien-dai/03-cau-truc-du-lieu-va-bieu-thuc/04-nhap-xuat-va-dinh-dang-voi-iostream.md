---
id: "cpp--14"
title: "Nhập xuất và định dạng với iostream"
description: "Dùng luồng nhập xuất C++ để đọc dữ liệu, in kết quả có định dạng và xử lý đầu vào không hợp lệ."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "iostream", "nhap-xuat"]
objectives:
  - "Giải thích vai trò của std::cin, std::cout và toán tử luồng."
  - "So sánh nhập theo token với nhập theo dòng bằng std::string."
  - "Vận dụng xuống dòng và định dạng cơ bản khi xuất dữ liệu."
  - "Kiểm tra trạng thái luồng và xử lý đầu vào không hợp lệ."
prerequisites:
  - "Kiểu dữ liệu, biến và hằng trong C++"
assessment: true
---

# Nhập xuất và định dạng với iostream
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách đưa dữ liệu vào chương trình và trình bày kết quả bằng các luồng chuẩn của C++. Kiểm tra trạng thái luồng giúp chương trình phản ứng rõ ràng khi người dùng nhập sai hoặc dữ liệu kết thúc bất ngờ.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Chương trình thường cần nhận dữ liệu từ người dùng, tính toán rồi trình bày kết quả dễ đọc. Trong C++, thư viện iostream cung cấp các luồng nhập xuất có kiểu, được dùng qua `std::cin` và `std::cout`. Bài này nối tiếp việc khai báo biến và kiểu dữ liệu: kiểu của biến quyết định dữ liệu nào có thể đọc vào đó. Sau khi nắm được nhập xuất, bạn sẽ sẵn sàng học cách kết hợp giá trị bằng toán tử và biểu thức.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của `std::cin`, `std::cout` và toán tử luồng.
- [ ] So sánh nhập theo token với nhập theo dòng bằng `std::string`.
- [ ] Vận dụng xuống dòng và định dạng cơ bản khi xuất dữ liệu.
- [ ] Kiểm tra trạng thái luồng và xử lý đầu vào không hợp lệ.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Kiểu dữ liệu, biến và hằng trong C++](./03-kieu-du-lieu-bien-va-hang-trong-c.md). Một biến có kiểu như `double` chứa giá trị số thực; một biến `std::string` chứa văn bản. Chương trình diện tích hình tròn cần đọc bán kính, giữ kết quả diện tích trong biến rồi in cả hai ra màn hình. Đó cũng là chu trình nhập, xử lý, xuất thường gặp.

## 4. Thử đoán trước
1. Nếu nhập `An Nguyen` bằng `std::cin >> ten`, biến `ten` nhận phần nào?
2. Nếu người dùng nhập chữ vào nơi chương trình đang chờ số nguyên, phép đọc có thành công không?
3. `\n` và `std::endl` đều có thể xuống dòng; chúng có khác nhau về hành vi không?

## 5. Kiến thức cốt lõi

### 5.1. Luồng chuẩn và toán tử luồng
**Input/output stream** (luồng nhập xuất) là giao diện để chương trình đọc hoặc ghi dữ liệu tuần tự. `std::cin` thường đọc từ đầu vào chuẩn, chẳng hạn bàn phím; `std::cout` thường ghi ra đầu ra chuẩn, chẳng hạn cửa sổ terminal. Tên được đặt trong `std` vì đây là các thành phần của thư viện chuẩn C++.

Toán tử `>>` trích dữ liệu từ luồng vào biến. Toán tử `<<` đưa dữ liệu từ biểu thức ra luồng. Có thể nối nhiều phép `<<` để dựng một dòng gồm nhãn, giá trị và đơn vị:

```cpp
#include <iostream>

int main() {
    double radius{};
    std::cout << "Nhap ban kinh: ";
    std::cin >> radius;
    std::cout << "Ban kinh: " << radius << " m\n";
}
```

Dấu `{}` khởi tạo biến về giá trị mặc định của kiểu số, ở đây là 0. Chương trình vẫn cần kiểm tra phép đọc; phần sau giải thích lý do.

### 5.2. Nhập theo token và nhập theo dòng
**Token** (đơn vị tách bằng khoảng trắng) là chuỗi ký tự liên tiếp không chứa khoảng trắng. Khi dùng `std::cin >>`, khoảng trắng đầu vào được bỏ qua và phép đọc dừng ở khoảng trắng tiếp theo. Vì vậy cách này thuận tiện với số, mã ngắn hoặc tên không có dấu cách.

Muốn đọc cả dòng, kể cả khoảng trắng, dùng `std::getline`. Văn bản thường được giữ trong `std::string`, cần include `<string>`:

```cpp
#include <iostream>
#include <string>

int main() {
    std::string full_name;
    std::cout << "Nhap ho ten: ";
    std::getline(std::cin, full_name);
    std::cout << "Xin chao, " << full_name << '\n';
}
```

| Cách đọc | Hàm / toán tử | Kết quả điển hình | Phù hợp khi |
|---|---|---|---|
| Theo token | `std::cin >> value` | Dừng tại khoảng trắng | Đọc số hoặc một từ |
| Theo dòng | `std::getline(std::cin, text)` | Giữ cả khoảng trắng đến hết dòng | Đọc họ tên, địa chỉ hoặc câu |

Nếu đọc token rồi đọc dòng ngay sau đó, ký tự xuống dòng còn lại từ lần nhập trước có thể khiến `getline` trả về một dòng rỗng. Có thể dùng `std::getline` cho toàn bộ đầu vào văn bản, hoặc xử lý phần còn lại có chủ đích. Khi bỏ phần còn lại đến hết dòng, `std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n')` cần `<limits>`; chỉ gọi sau một lần đọc token thành công và khi muốn bỏ các ký tự còn lại của dòng ấy.

### 5.3. Xuống dòng và định dạng
Để xuống dòng, có thể ghi `"\n"` hoặc ` '\n' `. `std::endl` cũng xuống dòng nhưng đồng thời yêu cầu đẩy bộ đệm đầu ra. Với đầu ra thông thường, ký tự xuống dòng thường là đủ; không cần ép đẩy bộ đệm sau từng dòng.

Các bộ điều khiển định dạng trong `<iomanip>` như `std::fixed`, `std::setprecision(n)` và `std::setw(n)` thay đổi cách hiển thị. `std::fixed` kết hợp với `std::setprecision(2)` yêu cầu hiển thị hai chữ số sau dấu thập phân; `std::setw(8)` đặt độ rộng tối thiểu cho lần xuất kế tiếp, không cắt giá trị dài hơn. Định dạng thường được giữ trên luồng cho các giá trị tiếp theo, còn `setw` chỉ áp dụng cho trường kế tiếp.

### 5.4. Trạng thái của luồng
Mỗi phép đọc có thể thất bại: người dùng nhập chữ thay vì số, dữ liệu bị kết thúc, hoặc luồng gặp lỗi. Có thể kiểm tra trực tiếp điều kiện của luồng trong `if`:

```cpp
int age{};
std::cout << "Nhap tuoi: ";
if (std::cin >> age) {
    std::cout << "Tuoi da nhap: " << age << '\n';
} else {
    std::cout << "Du lieu khong phai so nguyen.\n";
}
```

Khi phép trích xuất thất bại, trạng thái lỗi được giữ lại và các lần đọc tiếp theo cũng không tiến triển cho đến khi xử lý trạng thái đó. Với chương trình nhỏ, có thể báo lỗi rồi kết thúc. Vòng lặp nhập lại cần xóa trạng thái lỗi bằng `clear()` và bỏ dữ liệu không hợp lệ còn trong bộ đệm trước khi thử đọc lại.

### 5.5. Chu trình nhập, xử lý, xuất

```mermaid
flowchart LR
    A["Nhập dữ liệu"] --> B["Kiểm tra phép đọc"]
    B --> C["Xử lý bằng biểu thức"]
    C --> D["Xuất kết quả có định dạng"]
```

Trong ví dụ tính diện tích hình tròn, luồng nhập nhận bán kính, biểu thức tính diện tích dùng biến đã khai báo, rồi luồng xuất trình bày bán kính và diện tích. Tách các bước giúp dễ tìm lỗi: đầu vào sai khác với công thức sai, và cả hai khác với cách hiển thị chưa phù hợp.

## 6. Giải thích chi tiết

`std::cin >> radius` không tự hỏi người dùng nhập đúng kiểu. Nó cố phân tích ký tự từ luồng thành giá trị của kiểu biến. Nếu ký tự đầu vào không thể tạo thành giá trị hợp lệ cho kiểu đó, phép đọc thất bại và biến không nhận được giá trị mới đáng tin cậy. Vì thế, không nên dùng biến như thể phép đọc luôn thành công.

Định dạng đầu ra chỉ thay đổi cách biểu diễn giá trị, không thay đổi giá trị lưu trong biến. Chẳng hạn làm tròn cách hiển thị một số thực không có nghĩa là giá trị bên trong đã bị làm tròn. Đây là điều hữu ích khi cần kết quả gọn, nhưng nếu chương trình cần làm tròn về mặt tính toán thì đó là vấn đề riêng.

> [!TIP] Chọn cách đọc
> Dùng `>>` khi dữ liệu là các trường cách nhau bởi khoảng trắng. Dùng `getline` khi nội dung có thể chứa khoảng trắng hoặc cần lấy trọn một dòng.

> [!WARNING] Đừng bỏ qua lỗi
> Sau khi đọc thất bại, hãy xử lý trạng thái trước khi đọc tiếp. Nếu không, chương trình có thể mắc trong vòng lặp thử đọc lại mà không tiêu thụ thêm dữ liệu.

> [!NOTE] Xuống dòng
> `std::endl` vừa xuống dòng vừa đẩy bộ đệm. Với nhiều dòng đầu ra thông thường, `\n` tránh yêu cầu đẩy bộ đệm không cần thiết.

Khi phối hợp nhập số và nhập dòng, hãy quyết định rõ có giữ hay bỏ phần văn bản còn lại trên dòng. Một cách dễ hiểu cho người mới là dùng `getline` nhất quán nếu mọi dữ liệu đều là văn bản, sau đó phân tích từng dòng khi cần. Với bài toán nhỏ, lời nhắc nhập liệu nên nêu đơn vị và kiểu mong đợi để người dùng biết cần nhập gì.

## 7. Ví dụ minh họa
Giả sử chương trình tính diện tích hình tròn từ bán kính người dùng nhập. Ta cần đọc số thực, từ chối phép đọc sai, rồi in kết quả với hai chữ số thập phân. Hằng `pi` dưới đây chỉ phục vụ minh họa công thức.

```cpp
#include <iomanip>
#include <iostream>

int main() {
    constexpr double pi = 3.14159;
    double radius{};

    std::cout << "Nhap ban kinh (m): ";
    if (!(std::cin >> radius)) {
        std::cout << "Can nhap mot so.\n";
        return 1;
    }

    const double area = pi * radius * radius;
    std::cout << std::fixed << std::setprecision(2)
              << "Ban kinh: " << radius << " m\n"
              << "Dien tich: " << area << " m^2\n";
}
```

Thứ nhất, `radius` được khởi tạo trước để không chứa giá trị chưa xác định. Thứ hai, chương trình thử đọc và kiểm tra ngay kết quả; nếu đầu vào không thể chuyển thành số, nó thông báo và kết thúc với mã khác 0. Thứ ba, chỉ khi đọc thành công mới tính diện tích. Cuối cùng, `fixed` và `setprecision(2)` làm cho các số thực trong phần xuất có hai chữ số sau dấu thập phân. Con số dùng để hiển thị không làm thay đổi biểu thức tính diện tích.

## 8. Thực hành
Viết chương trình hỏi người dùng họ tên trên một dòng và số kilomet đã chạy trên một dòng khác. Chương trình phải giữ được khoảng trắng trong họ tên, kiểm tra số kilomet đọc được, rồi in lời xác nhận và quãng đường với một chữ số sau dấu thập phân.

- [ ] Khai báo `std::string` cho họ tên và `double` cho quãng đường.
- [ ] Dùng `std::getline` để đọc họ tên đầy đủ.
- [ ] Kiểm tra trạng thái khi đọc quãng đường.
- [ ] Dùng `<iomanip>` để định dạng kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iomanip>
#include <iostream>
#include <string>

int main() {
    std::string name;
    double kilometers{};

    std::cout << "Nhap ho ten: ";
    if (!std::getline(std::cin, name)) {
        return 1;
    }

    std::cout << "Nhap so kilomet: ";
    if (!(std::cin >> kilometers)) {
        std::cout << "Du lieu khong hop le.\n";
        return 1;
    }

    std::cout << "Xin chao, " << name << ". Ban da chay "
              << std::fixed << std::setprecision(1)
              << kilometers << " km.\n";
}
```

</details>

## 9. Những lỗi thường gặp
- **Nhầm `>>` với nhập cả dòng** — `>>` dừng ở khoảng trắng; `getline` lấy phần còn lại đến ký tự xuống dòng.
- **Nhầm `\n` với `std::endl`** — cả hai xuống dòng, nhưng `std::endl` còn đẩy bộ đệm.
- **Nhầm định dạng với thay đổi giá trị** — `setprecision` điều chỉnh cách hiển thị; nó không sửa giá trị đang lưu.
- **Nhầm biến đã khởi tạo với phép đọc thành công** — khởi tạo giúp có giá trị ban đầu, nhưng vẫn phải kiểm tra kết quả nhập.

## 10. Giải thích bằng lời của bạn
1. `std::cin` và `std::cout` đại diện cho hai hướng dữ liệu nào?
2. Vì sao `std::getline` phù hợp để đọc họ tên có dấu cách?
3. Khi phép đọc số thất bại, chương trình cần làm gì trước khi tiếp tục?
4. `std::fixed` và `std::setprecision` tác động lên phần nào của chương trình?

## 11. Câu hỏi ôn tập

### Câu 1
Toán tử nào thường dùng để đưa giá trị từ `std::cin` vào biến?

A. `<<`  
B. `>>`  
C. `==`  
D. `::`  

**Đáp án:** B. **Giải thích:** `>>` trích dữ liệu từ luồng vào biến; `<<` xuất dữ liệu ra luồng.

### Câu 2
Muốn đọc họ tên có thể chứa khoảng trắng vào `std::string name`, nên dùng cách nào?

A. `std::cout << name`  
B. `std::cin >> name`  
C. `std::getline(std::cin, name)`  
D. `std::cin << name`  

**Đáp án:** C. **Giải thích:** `getline` đọc đến hết dòng và giữ các khoảng trắng bên trong.

### Câu 3
Khi kết hợp `std::fixed` với `std::setprecision(2)`, đầu ra số thực được yêu cầu thế nào?

A. Có hai chữ số sau dấu thập phân  
B. Có tổng cộng hai chữ số  
C. Bị chuyển thành số nguyên  
D. Giá trị trong biến bị thay đổi  

**Đáp án:** A. **Giải thích:** Với định dạng fixed, precision chỉ số chữ số sau dấu thập phân; đây là thay đổi cách hiển thị.

### Câu 4
Đúng hay sai: Sau khi `std::cin >> value` thất bại, lần đọc kế tiếp tự động bỏ qua trạng thái lỗi và tiếp tục như bình thường.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trạng thái lỗi còn tồn tại; cần xử lý nó trước khi phép đọc tiếp theo có thể tiến triển.

### Câu 5
Nên chọn các phát biểu đúng về nhập xuất (chọn nhiều).

A. `std::cout` thường ghi ra đầu ra chuẩn.  
B. `std::cin >> word` đọc toàn bộ dòng kể cả mọi khoảng trắng.  
C. `std::endl` xuống dòng và yêu cầu đẩy bộ đệm.  
D. `std::string` chỉ lưu được một từ không có khoảng trắng.  

**Đáp án:** A, C. **Giải thích:** `cout` là luồng xuất chuẩn và `endl` xuống dòng kèm đẩy bộ đệm. Phép `>>` dừng ở khoảng trắng; `string` có thể chứa khoảng trắng khi được đọc bằng `getline`.

### Câu 6
Trong chương trình diện tích, vì sao cần kiểm tra `std::cin >> radius` trước khi tính?

**Đáp án:** Phép đọc có thể thất bại nếu đầu vào không chuyển được thành số thực. Chỉ tính sau khi xác nhận phép đọc thành công để không dùng dữ liệu đầu vào không hợp lệ.

### Câu 7
Cách nào phù hợp để đọc một mã ngắn không có khoảng trắng?

A. `std::getline` trong mọi tình huống  
B. `std::cin >> code`  
C. `std::cout >> code`  
D. `std::cin << code`  

**Đáp án:** B. **Giải thích:** Toán tử `>>` phù hợp để trích một token như mã ngắn; các lựa chọn còn lại không thực hiện đúng thao tác nhập.

## 12. Tóm tắt kiến thức
- `std::cin` đọc dữ liệu; `std::cout` xuất dữ liệu; `>>` và `<<` nối biến với luồng.
- `>>` đọc theo token và dừng tại khoảng trắng; `std::getline` đọc trọn dòng vào `std::string`.
- `\n` xuống dòng; `std::endl` xuống dòng đồng thời đẩy bộ đệm.
- `<iomanip>` cung cấp định dạng như `std::fixed`, `std::setprecision` và `std::setw`.
- Kiểm tra trạng thái luồng sau phép đọc để xử lý đầu vào không hợp lệ một cách rõ ràng.

## 13. Tài liệu tham khảo
- Lập trình C++ hiện đại từ nền tảng đến thực hành.
- C++ input/output library: `iostream`, `string`, `iomanip`.
- C++ reference: `std::basic_istream`, `std::basic_ostream`, `std::getline`.

## 14. Bài học tiếp theo
Tiếp tục với [Toán tử, biểu thức và ép kiểu](./05-toan-tu-bieu-thuc-va-ep-kieu.md) để kết hợp dữ liệu đã nhập thành những phép tính có chủ đích.
