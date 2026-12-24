---
id: "cpp--11"
title: "Đọc chương trình tính diện tích và chuyển ví dụ sang C++"
description: "Đọc được luồng nhập, tính và xuất của chương trình tính diện tích hình tròn, rồi viết lại ví dụ đó bằng C++."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "bieu-thuc", "nhap-xuat"]
objectives:
  - "Giải thích được luồng nhập dữ liệu, tính toán và xuất kết quả trong một chương trình nhỏ."
  - "So sánh được các thành phần nhập xuất của ví dụ C với cách viết C++ dùng iostream."
  - "Vận dụng được công thức diện tích hình tròn để viết chương trình C++ có biến và hằng."
  - "Nhận diện được giới hạn của hằng PI gần đúng và các giả định về dữ liệu nhập."
prerequisites:
  - "Ôn tập: Công cụ và chương trình đầu tiên"
assessment: true
---

# Đọc chương trình tính diện tích và chuyển ví dụ sang C++

> [!SUMMARY] Tóm tắt nhanh
> Bài này lần theo một chương trình nhỏ từ lúc nhận bán kính đến khi in diện tích, sau đó chuyển cách nhập xuất sang C++. Đọc được luồng dữ liệu giúp bạn hiểu biểu thức đang tính gì và kiểm tra chương trình có làm đúng việc hay không.

## 1. Tổng quan

Chương trình tính diện tích hình tròn là ví dụ gọn để thấy dữ liệu đi qua một chương trình như thế nào. Người dùng cung cấp bán kính, chương trình áp dụng công thức diện tích, rồi hiển thị kết quả. Ví dụ ban đầu dùng cú pháp C; khóa học tập trung vào C++ hiện đại nên ta sẽ phân biệt phần ý tưởng dùng chung với phần thư viện và cú pháp riêng. Bài này mở đầu Module Dữ liệu và biểu thức; các bài sau sẽ đào sâu kiểu số, nhập xuất và toán tử.

## 2. Mục tiêu học tập

- [ ] Giải thích được luồng nhập dữ liệu, tính toán và xuất kết quả trong một chương trình nhỏ.
- [ ] So sánh được các thành phần nhập xuất của ví dụ C với cách viết C++ dùng iostream.
- [ ] Vận dụng được công thức diện tích hình tròn để viết chương trình C++ có biến và hằng.
- [ ] Nhận diện được giới hạn của hằng PI gần đúng và các giả định về dữ liệu nhập.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Công cụ và chương trình đầu tiên](../02-cong-cu-va-chuong-trinh-dau-tien/06-on-tap-cong-cu-va-chuong-trinh-dau-tien.md). Bạn nên nhớ một chương trình có mã nguồn, được biên dịch rồi chạy; hàm `main` là nơi chương trình bắt đầu thực thi. Trong ví dụ dưới đây, `double` dùng để lưu số có phần thập phân, còn phép nhân được viết bằng toán tử `*`.

## 4. Thử đoán trước

1. Chương trình cần lưu đầu vào nào để tính diện tích hình tròn?
2. Nếu bán kính tăng gấp đôi, diện tích thay đổi theo hệ số nào?
3. Vì sao một hằng số PI được khai báo riêng thay vì lặp lại số đó trong biểu thức?

## 5. Kiến thức cốt lõi

### 5.1. Từ đầu vào tới kết quả

Một chương trình giải bài toán thường nhận dữ liệu, biến đổi dữ liệu và đưa kết quả ra ngoài. Với hình tròn, đầu vào là bán kính $r$, phép tính là $A = \pi r^2$, kết quả là diện tích $A$. Đây là luồng dữ liệu chứ không phải ba chương trình riêng biệt.

```mermaid
flowchart LR
    A["Nhập bán kính r"] --> B["Tính A = pi nhân r nhân r"]
    B --> C["In bán kính và diện tích"]
```

Trong mã C ban đầu, `radius` giữ bán kính, `area` giữ kết quả. Hai biến được khởi tạo bằng `0.0`; sau đó đầu vào ghi giá trị vào `radius`, biểu thức gán kết quả cho `area`, và lệnh in hiển thị cả hai.

### 5.2. Đọc các dòng chính của chương trình C

```c
#include <stdio.h>
#define PI 3.14159
int main() {
    double area = 0.0, radius = 0.0;
    printf("Enter radius: ");
    scanf("%lf", &radius);
    area = PI * radius * radius;
    printf("Radius of %lf meters; area is %lf sq. meters\n", radius, area);
    return 0;
}
```

`#include <stdio.h>` đưa khai báo của các hàm nhập xuất kiểu C vào chương trình. `#define PI 3.14159` là chỉ thị tiền xử lý tạo một tên thay thế; trước khi biên dịch, các lần xuất hiện của `PI` được thay bằng phần văn bản `3.14159`. Hàm `main` chứa các bước thực thi. `printf` in lời nhắc và kết quả; `scanf` đọc một số thực theo định dạng `%lf`. Dấu `&` trong `&radius` cung cấp địa chỉ biến để `scanf` có thể ghi dữ liệu vào đó.

`area = PI * radius * radius` nhân PI với bán kính hai lần. Viết hai phép nhân tường minh tránh cần một hàm lũy thừa tổng quát. `return 0` kết thúc `main` và báo trạng thái thành công theo quy ước thông dụng.

### 5.3. Chuyển ý tưởng sang C++

Trong C++ nhập môn, ta có thể dùng **iostream** (luồng nhập xuất) cùng `std::cin` và `std::cout`. **constant** (hằng số) là tên gắn với giá trị không đổi trong phạm vi chương trình; `constexpr` thể hiện rằng giá trị có thể được xác định lúc biên dịch. Mã dưới đây giữ ý tưởng của ví dụ, nhưng dùng cách nhập xuất C++:

```cpp
#include <iostream>

int main() {
    constexpr double pi = 3.14159;
    double radius = 0.0;
    double area = 0.0;

    std::cout << "Enter radius: ";
    std::cin >> radius;

    area = pi * radius * radius;
    std::cout << "Radius: " << radius
              << " meters; area: " << area << " sq. meters\n";
    return 0;
}
```

`std::cin >> radius` đọc một giá trị vào biến. `std::cout << ...` nối các phần cần in theo thứ tự. Tiền tố `std::` chỉ ra tên thuộc không gian tên chuẩn của C++. Có thể dùng `using namespace std;` trong ví dụ nhỏ, nhưng viết rõ `std::` giúp nhận ra nguồn gốc tên và tránh đưa cả không gian tên vào phạm vi hiện tại.

| Nhiệm vụ | C trong ví dụ | C++ trong ví dụ |
|---|---|---|
| Nhập một số | `scanf("%lf", &radius)` | `std::cin >> radius` |
| In văn bản và số | `printf` với định dạng | `std::cout <<` nối từng phần |
| Khai báo PI | `#define PI 3.14159` | `constexpr double pi = 3.14159` |
| Kết thúc bình thường | `return 0` | `return 0` |

## 6. Giải thích chi tiết

Cả hai phiên bản cùng thực hiện một thuật toán. Khác biệt dễ thấy nằm ở giao diện nhập xuất và cách đặt hằng. Trong C, `printf` cần chuỗi định dạng tương ứng với kiểu dữ liệu; đặt sai định dạng có thể khiến chương trình hoạt động sai. Với `std::cout`, toán tử `<<` nhận giá trị và xử lý cách biểu diễn theo kiểu. C++ vẫn có thể sử dụng thư viện C, nhưng bài này chọn iostream để nhất quán với hướng học C++.

Cách tính `pi * radius * radius` tương đương $\pi r^2$. Phép nhân kết hợp từ trái sang phải, nên chương trình nhân PI với bán kính rồi nhân tiếp với bán kính. Nếu tính tay với bán kính $2$ mét, ta có $3.14159 \times 2 \times 2 = 12.56636$ mét vuông. Đây là ví dụ tính tay, không phải cam kết về độ chính xác hình học tuyệt đối.

`3.14159` là giá trị gần đúng của $\pi$. Vì thế kết quả cũng là gần đúng; số chữ số được in mặc định còn phụ thuộc cách định dạng luồng và môi trường thư viện. Với ứng dụng cần quy tắc độ chính xác rõ ràng, cần chọn kiểu và định dạng phù hợp, nội dung sẽ được xem xét kỹ hơn ở bài về quãng đường và độ chính xác số.

> [!TIP] Đọc theo vai trò
> Khi đọc mã lạ, hãy gạch chân nơi dữ liệu vào, khoanh biểu thức tạo kết quả, rồi tìm lệnh đưa kết quả ra. Cách này giúp bạn hiểu chương trình trước khi vướng vào chi tiết cú pháp.

Ví dụ C gốc giả định người dùng nhập được một số hợp lệ. `scanf` có thể báo số trường đọc thành công, nhưng mã không kiểm tra giá trị trả về. Tương tự, chương trình C++ minh họa cũng chưa kiểm tra trạng thái của `std::cin` và chưa từ chối bán kính âm. Đây là giới hạn có chủ ý để tập trung vào luồng cơ bản; chương trình dùng thật cần xác thực đầu vào. Bán kính hình học không âm, nên giá trị âm không có ý nghĩa trong bài toán này.

> [!WARNING] Đầu vào hợp lệ
> Nếu người dùng nhập chữ thay vì số, phép tính không còn nhận được bán kính hợp lệ. Trước khi dựa vào kết quả trong ứng dụng thực tế, hãy kiểm tra thành công của thao tác nhập và miền giá trị được phép.

Một hằng có tên như `pi` giúp biểu thức nói rõ ý nghĩa và tránh nhiều chỗ dùng những bản sao số gần đúng khác nhau. `constexpr` phù hợp cho hằng có giá trị xác định lúc biên dịch. Hằng này không phải một biến nhập từ người dùng và không thay đổi khi chương trình chạy.

## 7. Ví dụ minh họa

Giả sử cần tính diện tích một mặt bàn tròn có bán kính $0.5$ mét. Ta sẽ lần theo từng bước thay vì nhìn ngay vào dòng kết quả.

1. Xác định đầu vào: bán kính là `0.5`, đơn vị mét.
2. Chọn biến `radius` kiểu `double` vì giá trị có phần thập phân.
3. Chọn hằng `pi` gần đúng là `3.14159` như trong ví dụ.
4. Thay vào công thức: $A = 3.14159 \times 0.5 \times 0.5 = 0.7853975$ mét vuông (tính tay).
5. Gán biểu thức cho `area`, rồi in cả bán kính và diện tích với đơn vị.

Lý do cần ghi đơn vị là vì con số `0.7853975` đứng riêng chưa cho biết đang đo chiều dài hay diện tích. Đơn vị của diện tích là mét vuông, do phép nhân hai độ dài tạo ra bình phương đơn vị.

## 8. Thực hành

Viết chương trình C++ đọc bán kính hình tròn, tính diện tích và in bán kính cùng diện tích. Dùng `constexpr double pi = 3.14159`, `double` cho dữ liệu, và `std::cin`/`std::cout`. Chưa cần xử lý lỗi nhập trong bài này.

- [ ] Khai báo `pi`, `radius` và `area`.
- [ ] Hiển thị lời nhắc trước khi đọc bán kính.
- [ ] Tính diện tích bằng hai phép nhân bán kính.
- [ ] In rõ nhãn và đơn vị mét vuông.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    constexpr double pi = 3.14159;
    double radius = 0.0;
    double area = 0.0;

    std::cout << "Enter radius in meters: ";
    std::cin >> radius;
    area = pi * radius * radius;
    std::cout << "Radius: " << radius
              << " meters; area: " << area << " sq. meters\n";
    return 0;
}
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm bán kính với đường kính** — công thức cần bán kính, tức khoảng cách từ tâm tới đường tròn; nếu đề cho đường kính thì phải đổi trước.
- **Nhầm diện tích với chu vi** — diện tích dùng $\pi r^2$ và đơn vị bình phương; chu vi dùng $2\pi r$ và đơn vị độ dài.
- **Nhầm `#define` với hằng C++ có kiểu** — `#define` thay văn bản trước biên dịch, còn `constexpr double` là khai báo có kiểu và phạm vi theo quy tắc C++.
- **Nhầm `std::cin` với `std::cout`** — `cin` đọc vào chương trình qua `>>`; `cout` đưa nội dung ra ngoài qua `<<`.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả dữ liệu đi từ người dùng tới kết quả diện tích như thế nào.
2. Hãy giải thích vì sao bán kính được nhân hai lần trong biểu thức.
3. Hãy nêu một điểm khác nhau giữa `scanf`/`printf` và `std::cin`/`std::cout`.
4. Hãy giải thích vì sao kết quả dùng `3.14159` là kết quả gần đúng.

## 11. Câu hỏi ôn tập

### Câu 1

Biến nào lưu giá trị người dùng nhập để làm bán kính trong chương trình C mẫu?

A. `area`  
B. `radius`  
C. `PI`  
D. `main`  

**Đáp án:** B. **Giải thích:** `radius` nhận số do người dùng nhập; `area` giữ diện tích, `PI` là hằng gần đúng, còn `main` là hàm.

### Câu 2

Biểu thức nào tính diện tích hình tròn khi `radius` là bán kính?

A. `pi + radius + radius`  
B. `2 * pi * radius`  
C. `pi * radius * radius`  
D. `radius * radius`  

**Đáp án:** C. **Giải thích:** Diện tích là $\pi r^2$; lựa chọn B là công thức chu vi, còn A và D thiếu phép nhân với PI.

### Câu 3

Trong C++, thao tác nào đọc một số vào biến `radius`?

A. `std::cin >> radius`  
B. `std::cout >> radius`  
C. `printf(radius)`  
D. `return radius`  

**Đáp án:** A. **Giải thích:** `std::cin` là luồng nhập và dùng `>>` để đọc vào biến; `std::cout` dùng để xuất.

### Câu 4

Chọn các nhận định đúng về chương trình tính diện tích (chọn nhiều).

A. `area` được dùng để lưu kết quả diện tích.  
B. `radius` là hằng số PI.  
C. `3.14159` là giá trị gần đúng được dùng cho PI.  
D. `std::cout` đọc dữ liệu từ bàn phím.  

**Đáp án:** A, C. **Giải thích:** `area` giữ kết quả, còn `3.14159` là PI gần đúng; `radius` là bán kính và `std::cout` xuất dữ liệu.

### Câu 5

Đúng hay sai: Trong C, `scanf("%lf", &radius)` dùng `&radius` để truyền địa chỉ nơi hàm có thể ghi giá trị nhập vào.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `scanf` cần địa chỉ biến đích để lưu dữ liệu; dấu `&` lấy địa chỉ của `radius`.

### Câu 6

Giả sử bán kính hình tròn tăng gấp đôi. Diện tích theo công thức $A = \pi r^2$ thay đổi thế nào?

A. Tăng gấp đôi.  
B. Không thay đổi.  
C. Giảm còn một nửa.  
D. Tăng gấp bốn.  

**Đáp án:** D. **Giải thích:** Khi thay $r$ bằng $2r$, diện tích thành $\pi(2r)^2 = 4\pi r^2$.

### Câu 7

Vì sao mã C++ minh họa khai báo `pi` bằng `constexpr double`?

**Đáp án:** `constexpr` biểu thị một giá trị hằng có thể biết lúc biên dịch, còn `double` cho biết kiểu số dùng để biểu diễn giá trị gần đúng có phần thập phân.

## 12. Tóm tắt kiến thức

- Chương trình hình tròn nhận bán kính, tính $A = \pi r^2$ và in thông tin cần thiết.
- `radius` giữ đầu vào; `area` giữ kết quả; PI là hằng gần đúng.
- C dùng `scanf`/`printf`; ví dụ C++ dùng `std::cin`/`std::cout`.
- `constexpr double` tạo hằng có kiểu trong C++; biểu thức vẫn dùng toán tử `*` thông thường.
- Mã minh họa chưa kiểm tra lỗi nhập hay bán kính âm, nên ứng dụng thực tế cần bổ sung xác thực.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành.
- C++ language: constant expressions; C++ iostream library; công thức diện tích hình tròn.

## 14. Bài học tiếp theo

Tiếp tục với [Phân tích phép tính quãng đường và độ chính xác số](./02-phan-tich-phep-tinh-quang-duong-va-do-chinh-xac-so.md), nơi bạn sẽ xem kiểu số và cách biểu diễn ảnh hưởng thế nào tới kết quả phép tính.
