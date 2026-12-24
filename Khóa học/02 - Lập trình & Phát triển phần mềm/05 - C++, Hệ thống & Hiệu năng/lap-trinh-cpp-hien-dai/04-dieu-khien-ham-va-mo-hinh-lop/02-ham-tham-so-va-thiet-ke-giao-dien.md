---
id: "cpp--18"
title: "Hàm, tham số và thiết kế giao diện"
description: "Khai báo, định nghĩa và gọi hàm với tham số phù hợp để chia chương trình thành các phần an toàn, rõ trách nhiệm."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "ham", "thiet-ke-giao-dien"]
objectives:
  - "Giải thích khai báo, định nghĩa, prototype và giá trị trả về của hàm."
  - "So sánh tham trị, tham chiếu và tham chiếu hằng để chọn cách truyền phù hợp."
  - "Vận dụng overload và phạm vi tên khi thiết kế giao diện hàm."
  - "Chia nhiệm vụ thành các hàm có trách nhiệm rõ ràng và tránh tham chiếu treo."
prerequisites:
  - "Rẽ nhánh, vòng lặp và xử lý tình huống"
assessment: true
---

# Hàm, tham số và thiết kế giao diện

> [!SUMMARY] Tóm tắt nhanh
> Hàm gom một thao tác có tên, đầu vào và kết quả để chương trình dễ đọc, kiểm tra và tái sử dụng. Bài này tập trung vào khai báo, truyền dữ liệu và thiết kế giao diện an toàn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi biết điều khiển luồng chạy bằng rẽ nhánh và vòng lặp, ta cần cách đặt tên cho thao tác có thể dùng lại. Hàm chia chương trình dài thành các phần nhỏ, mỗi phần giải quyết một trách nhiệm. Chữ ký hàm là giao diện giữa nơi gọi và nơi thực hiện: nó cho biết hàm cần gì và trả về gì. Thiết kế tham số tốt giúp tránh sao chép không cần thiết, sửa nhầm dữ liệu và lỗi vòng đời.

## 2. Mục tiêu học tập

- [ ] Giải thích khai báo, định nghĩa, prototype và giá trị trả về của hàm.
- [ ] So sánh tham trị, tham chiếu và tham chiếu hằng để chọn cách truyền phù hợp.
- [ ] Vận dụng overload và phạm vi tên khi thiết kế giao diện hàm.
- [ ] Chia nhiệm vụ thành các hàm có trách nhiệm rõ ràng và tránh tham chiếu treo.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Rẽ nhánh, vòng lặp và xử lý tình huống](./01-re-nhanh-vong-lap-va-xu-ly-tinh-huong.md). Hàm có thể chứa các câu lệnh điều khiển đã học, như vòng lặp tính tổng hoặc nhánh kiểm tra đầu vào. Cần nhớ kiểu dữ liệu xác định loại giá trị; biến có tên và phạm vi sử dụng nhất định.

## 4. Thử đoán trước

1. Nếu truyền số nguyên vào hàm rồi gán lại tham số, biến bên gọi có đổi không?
2. Hàm chỉ đọc đối tượng lớn nên nhận tham số thế nào để tránh sửa nó?
3. Điều gì cho phép nhiều hàm cùng tên mà lời gọi vẫn chọn được phiên bản?

## 5. Kiến thức cốt lõi

### 5.1. Khai báo, định nghĩa và prototype

**Function declaration** (khai báo hàm) báo cho trình biên dịch tên hàm, kiểu trả về và kiểu tham số. Khai báo đầy đủ kiểu này thường gọi là **prototype** (nguyên mẫu hàm) và kết thúc bằng dấu chấm phẩy. **Function definition** (định nghĩa hàm) cung cấp thân hàm, tức các câu lệnh thực hiện công việc.

```cpp
int cong(int a, int b); // prototype

int main() {
    return cong(2, 3);
}

int cong(int a, int b) { // định nghĩa
    return a + b;
}
```

Tên tham số trong khai báo có thể bỏ, nhưng ghi tên thường giúp hiểu giao diện. `main` gọi được `cong` vì khai báo xuất hiện trước lời gọi.

### 5.2. Tham trị, tham chiếu và tham chiếu hằng

**Pass by value** (truyền tham trị) khởi tạo tham số cục bộ từ giá trị truyền vào. Gán cho tham số không sửa biến gốc. Cách này rõ ràng và thường phù hợp với kiểu nhỏ như `int` hay `double`.

**Pass by reference** (truyền tham chiếu) dùng `&` trong kiểu tham số để hàm làm việc với đối tượng ban đầu. Hàm có thể thay đổi đối tượng đó, nên giao diện cần thể hiện rõ ý định.

**Const reference** (tham chiếu hằng) viết `const T&`: hàm đọc đối tượng mà không sửa qua tham số ấy. Cách này tránh sao chép đối tượng lớn. Với kiểu nhỏ, tham trị thường đơn giản hơn.

| Cách truyền | Ví dụ kiểu tham số | Sửa đối tượng bên gọi? | Tạo bản sao? |
|---|---|---|---|
| Tham trị | `int x` | Không qua x | Có |
| Tham chiếu | `int& x` | Có thể | Không |
| Tham chiếu hằng | `const std::string& s` | Không qua s | Không |

### 5.3. Giá trị trả về và lời gọi

**Return value** (giá trị trả về) là kết quả hàm gửi về nơi gọi bằng `return`. Kiểu trả về đứng trước tên hàm. Hàm trả `void` chỉ thực hiện thao tác mà không trả giá trị. Hàm có kiểu trả về khác `void` cần trả giá trị phù hợp trên mọi đường đi có thể thực thi.

```cpp
double dien_tich(double rong, double cao) {
    return rong * cao;
}
```

Lời gọi `dien_tich(3.0, 2.0)` tạo kết quả `6.0` tính tay. Nơi gọi có thể lưu, in hoặc dùng kết quả trong biểu thức. Trả kết quả thay vì sửa biến ngoài giúp quan hệ đầu vào–đầu ra dễ nhận ra.

### 5.4. Overload và phạm vi tên

**Function overloading** (nạp chồng hàm) cho phép nhiều hàm cùng tên nếu danh sách kiểu tham số khác nhau. Trình biên dịch chọn phiên bản phù hợp với đối số. Chỉ khác kiểu trả về không đủ để overload.

```cpp
int lon_hon(int a, int b) { return a > b ? a : b; }
double lon_hon(double a, double b) { return a > b ? a : b; }
```

**Scope** (phạm vi tên) là vùng mà một tên được sử dụng. Tham số và biến trong thân hàm thường thuộc phạm vi hàm; biến cục bộ ở hàm khác có thể trùng tên mà vẫn là biến khác. Đặt tên theo vai trò và tránh truyền dữ liệu ngầm qua biến toàn cục.

### 5.5. Chia hàm theo trách nhiệm

Một hàm nên có nhiệm vụ diễn đạt được bằng một câu: kiểm tra dữ liệu, tính toán hoặc trình bày kết quả. Tách việc khác nhau giúp đổi phần nhập xuất mà ít ảnh hưởng phép tính, đồng thời kiểm tra từng phần độc lập. Không nên chia vụn đến mức hàm không còn ý nghĩa riêng.

```mermaid
flowchart LR
    A["Dữ liệu đầu vào"] --> B["Kiểm tra hợp lệ"]
    B --> C["Tính toán"]
    C --> D["Trả kết quả"]
    D --> E["Hiển thị"]
```

## 6. Giải thích chi tiết

Tham số là tên cục bộ đại diện cho dữ liệu nơi gọi cung cấp. Với tham trị, hàm có bản sao độc lập theo quy tắc của kiểu đó. Với tham chiếu, tham số là bí danh của đối tượng được truyền vào. Vì thế `int&` thường hợp lý khi việc sửa đối tượng là kết quả có chủ ý, không phải cách tùy tiện để tránh sao chép.

> [!TIP] Chọn kiểu truyền
> Với kiểu nhỏ như số nguyên, bắt đầu bằng tham trị. Với đối tượng cần đọc mà có thể tốn kém khi sao chép, cân nhắc `const T&`. Chỉ dùng `T&` khi hàm cần sửa đối tượng và điều đó thuộc giao diện.

Tham chiếu phải gắn với đối tượng còn sống. Trả tham chiếu đến biến cục bộ là lỗi vì biến kết thúc vòng đời khi hàm trả về, để lại tham chiếu treo. Trả tham chiếu tới đối tượng đã bị hủy cũng không an toàn. Khi cần trả kết quả mới, thường trả theo giá trị; trình biên dịch có thể tối ưu việc trả đối tượng.

> [!WARNING] Tránh tham chiếu treo
> Không trả `T&` hoặc `const T&` trỏ tới biến cục bộ. Hãy trả giá trị, hoặc chỉ trả tham chiếu khi đối tượng chắc chắn còn sống trong suốt thời gian sử dụng.

Prototype và định nghĩa phải tương thích về kiểu trả về, tên hàm và kiểu tham số. Trong dự án nhiều tệp, khai báo thường ở header và định nghĩa ở tệp nguồn; cách tổ chức đó thuộc bài về dự án và build.

Overload hữu ích khi thao tác cùng ý nghĩa nhận kiểu dữ liệu khác nhau. Quá nhiều phiên bản gần giống nhau làm giao diện khó đoán. Chuyển đổi kiểu đối số cũng có thể khiến lời gọi mơ hồ; dùng kiểu rõ ràng hoặc tên hàm khác. Phạm vi tên cô lập biến cục bộ nhưng không thay thế việc truyền tham số tường minh.

## 7. Ví dụ minh họa

Giả sử chương trình tính tiền sau giảm giá. Ta muốn kiểm tra giá và tỷ lệ giảm, tính số tiền cuối rồi in kết quả. Tách phép tính khỏi hiển thị giúp dùng kết quả ở chỗ khác.

Bước 1: xác định giao diện. Giá và tỷ lệ chỉ cần đọc; hàm trả số tiền cuối. Bước 2: chọn tham số. Ví dụ dùng tham chiếu hằng để minh họa; với `double` nhỏ, tham trị thường gọn hơn. Bước 3: kiểm tra miền giá trị và trả kết quả.

```cpp
#include <iostream>
#include <stdexcept>

double tien_sau_giam(const double& gia, const double& ti_le) {
    if (gia < 0.0 || ti_le < 0.0 || ti_le > 1.0) {
        throw std::invalid_argument("Du lieu khong hop le");
    }
    return gia * (1.0 - ti_le);
}

int main() {
    const double gia = 100.0;
    const double ti_le = 0.2;
    try {
        std::cout << tien_sau_giam(gia, ti_le) << '\n';
    } catch (const std::invalid_argument& loi) {
        std::cout << loi.what() << '\n';
    }
}
```

Kết quả `80.0` là phép tính tay. `tien_sau_giam` kiểm tra và tính, còn `main` trình bày. Nếu chương trình lớn hơn, việc đọc dữ liệu từ người dùng có thể thành hàm riêng. Ngoại lệ `std::invalid_argument` là một lựa chọn để báo dữ liệu sai; phần gọi có trách nhiệm bắt và xử lý.

## 8. Thực hành

Viết chương trình có hàm `la_hop_le` nhận số nguyên bằng tham trị và trả `bool`, đúng khi số trong đoạn 1 đến 100. Viết `binh_phuong` nhận số nguyên và trả bình phương. Trong `main`, chỉ in bình phương khi số hợp lệ.

- [ ] Có prototype trước `main` và định nghĩa tương ứng.
- [ ] Hàm kiểm tra không sửa đối số.
- [ ] Kết quả bình phương được trả về bằng `return`.
- [ ] Không dùng biến toàn cục để chuyển dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

bool la_hop_le(int so);
int binh_phuong(int so);

int main() {
    const int so = 7;
    if (la_hop_le(so)) {
        std::cout << binh_phuong(so) << '\n';
    }
}

bool la_hop_le(int so) {
    return so >= 1 && so <= 100;
}

int binh_phuong(int so) {
    return so * so;
}
```

Tham trị hợp lý vì hai hàm chỉ đọc một số nguyên nhỏ. Mỗi hàm có trách nhiệm xác định.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khai báo với định nghĩa** — khai báo giới thiệu chữ ký; định nghĩa có thân hàm thực thi.
- **Nhầm tham trị với tham chiếu** — gán cho bản sao không đổi biến bên gọi; gán qua `T&` có thể đổi biến đó.
- **Nhầm `const T&` với `T&`** — tham chiếu hằng chỉ cho đọc qua tham số; tham chiếu thường cho phép sửa.
- **Nhầm trả tham chiếu với trả giá trị** — tham chiếu phải trỏ tới đối tượng còn sống; giá trị trả về là kết quả theo kiểu trả về.

## 10. Giải thích bằng lời của bạn

1. Prototype giúp gì khi hàm được định nghĩa sau nơi gọi?
2. Khi nào nên dùng tham trị, `T&` và `const T&`?
3. Vì sao không được trả tham chiếu tới biến cục bộ?
4. Hãy nêu cách chia thao tác tính toán và hiển thị thành các hàm có trách nhiệm rõ.

## 11. Câu hỏi ôn tập

### Câu 1

Phần nào của hàm cung cấp các câu lệnh thực hiện công việc?

A. Prototype kết thúc bằng dấu chấm phẩy  
B. Danh sách đối số tại lời gọi  
C. Định nghĩa có thân hàm  
D. Tên kiểu trả về đứng riêng  

**Đáp án:** C. **Giải thích:** Thân hàm trong định nghĩa chứa phần thực thi; prototype chỉ khai báo giao diện.

### Câu 2

Một hàm chỉ đọc `std::string` lớn và không sửa nó. Kiểu tham số nào thường phù hợp?

A. `const std::string&`  
B. `std::string&`  
C. `std::string*` không kiểm tra  
D. `void`  

**Đáp án:** A. **Giải thích:** Tham chiếu hằng cho phép đọc mà tránh bản sao; tham chiếu thường cho phép sửa, còn con trỏ không cần thiết.

### Câu 3

Đâu là overload hợp lệ của `int tinh(int)`?

A. `double tinh(int)`  
B. `int tinh(double)`  
C. Khai báo lại `int tinh(int)` ở cùng phạm vi  
D. `void tinh(int)`  

**Đáp án:** B. **Giải thích:** Danh sách kiểu tham số khác nhau tạo overload; chỉ đổi kiểu trả về không đủ.

### Câu 4

(chọn nhiều) Cách truyền nào có thể cho phép hàm sửa đối tượng bên gọi?

A. `int x`  
B. `const int& x`  
C. `int& x`  
D. `std::string& s`  

**Đáp án:** C, D. **Giải thích:** `int&` và `std::string&` là tham chiếu không hằng nên hàm có thể sửa đối tượng bên gọi; `int` là bản sao còn `const int&` chỉ cho đọc.

### Câu 5

Đúng hay sai: Trả tham chiếu tới biến cục bộ là an toàn vì biến đã được tạo trước khi hàm trả về.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biến cục bộ hết vòng đời khi hàm kết thúc nên tham chiếu trả về sẽ treo.

### Câu 6

Trong `int tong(int a, int b)`, phạm vi thông thường của `a` và `b` là đâu?

A. Mọi hàm trong chương trình  
B. Thân hàm `tong`  
C. Tệp thực thi sau khi biên dịch  
D. Mọi tệp có cùng tên biến  

**Đáp án:** B. **Giải thích:** Tham số là tên cục bộ thuộc phạm vi hàm; hàm khác có thể dùng tên giống vậy cho biến khác.

### Câu 7

Vì sao nên tách phần tính toán khỏi phần hiển thị khi chúng có trách nhiệm khác nhau?

**Đáp án:** Tách riêng giúp thay đổi cách trình bày mà không phải sửa phép tính, đồng thời có thể gọi và kiểm tra phần tính toán độc lập.

## 12. Tóm tắt kiến thức

- Prototype khai báo chữ ký; định nghĩa cung cấp thân hàm.
- Tham trị làm việc với bản sao; `T&` có thể sửa đối tượng gốc; `const T&` cho phép đọc mà không sao chép đối tượng.
- Giá trị trả về chuyển kết quả về nơi gọi; overload dựa trên khác biệt danh sách kiểu tham số.
- Tên cục bộ thuộc phạm vi của nó; chia hàm theo trách nhiệm làm rõ luồng dữ liệu.
- Không trả tham chiếu tới đối tượng đã hết vòng đời.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- cppreference: Functions
- cppreference: References

## 14. Bài học tiếp theo

Tiếp tục với [Mảng, std::array và std::vector](./03-mang-std-array-va-std-vector.md) để học cách biểu diễn nhiều phần tử và truyền chúng qua hàm.
