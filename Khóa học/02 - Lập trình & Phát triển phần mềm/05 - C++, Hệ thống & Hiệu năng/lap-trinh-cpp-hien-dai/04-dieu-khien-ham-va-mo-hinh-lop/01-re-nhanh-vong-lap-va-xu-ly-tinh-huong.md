---
id: "cpp--17"
title: "Rẽ nhánh, vòng lặp và xử lý tình huống"
description: "Sau bài này, bạn có thể chọn cấu trúc điều khiển phù hợp, kiểm tra điều kiện biên và xử lý nhiều ca nhập liệu trong chương trình C++."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "re-nhanh", "vong-lap"]
objectives:
  - "Giải thích cách hoạt động và so sánh if, switch, for, while và range-based for."
  - "Vận dụng break và continue để điều khiển vòng lặp có chủ đích."
  - "Liệt kê và kiểm tra điều kiện biên trong bài toán có rẽ nhánh hoặc lặp."
  - "Viết chương trình nhỏ xử lý nhiều ca nhập liệu và dữ liệu không hợp lệ."
prerequisites:
  - "Ôn tập: Dữ liệu và biểu thức"
assessment: true
---

# Rẽ nhánh, vòng lặp và xử lý tình huống

> [!SUMMARY] Tóm tắt nhanh
> Rẽ nhánh giúp chương trình chọn hành động theo dữ liệu; vòng lặp giúp lặp lại công việc mà không nhân bản mã. Chọn cấu trúc đúng và kiểm tra các trường hợp biên giúp chương trình dễ đọc, đúng đắn và xử lý được nhiều ca nhập liệu.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Ôn tập: Dữ liệu và biểu thức](../03-cau-truc-du-lieu-va-bieu-thuc/06-on-tap-du-lieu-va-bieu-thuc.md), bạn đã làm việc với giá trị, biến và biểu thức. Một biểu thức có thể tính ra kết quả, nhưng chương trình còn cần quyết định dùng kết quả đó thế nào và khi nào cần lặp lại thao tác. Bài này giới thiệu các cấu trúc điều khiển cơ bản của C++: `if`, `switch`, `for`, `while` và vòng lặp theo từng phần tử. Ta cũng sẽ dùng `break`, `continue` và cách rà soát điều kiện biên để chương trình nhỏ xử lý được dữ liệu thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích cách hoạt động và so sánh `if`, `switch`, `for`, `while` và range-based `for`.
- [ ] Vận dụng `break` và `continue` để điều khiển vòng lặp có chủ đích.
- [ ] Liệt kê và kiểm tra điều kiện biên trong bài toán có rẽ nhánh hoặc lặp.
- [ ] Viết chương trình nhỏ xử lý nhiều ca nhập liệu và dữ liệu không hợp lệ.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách khai báo biến, dùng kiểu `bool`, so sánh hai giá trị bằng các toán tử như `<`, `==`, và kết hợp điều kiện bằng `&&`, `||`. Nếu cần xem lại, hãy mở [Ôn tập: Dữ liệu và biểu thức](../03-cau-truc-du-lieu-va-bieu-thuc/06-on-tap-du-lieu-va-bieu-thuc.md). Một biểu thức điều kiện trong C++ được đánh giá thành đúng hoặc sai; điều đó quyết định nhánh nào chạy hoặc vòng lặp có tiếp tục hay không.

## 4. Thử đoán trước

1. Khi biết chính xác cần lặp mười lượt, bạn sẽ chọn vòng lặp nào? Vì sao?
2. Nếu người dùng nhập một lựa chọn nằm ngoài các giá trị hỗ trợ, chương trình nên phản hồi thế nào?
3. Điều gì có thể xảy ra nếu biến điều khiển vòng lặp không bao giờ tiến gần đến lúc điều kiện sai?

## 5. Kiến thức cốt lõi

### 5.1. Rẽ nhánh với `if` và `else`

**Conditional statement** (câu lệnh điều kiện) `if` chạy một khối lệnh khi điều kiện đúng. Có thể thêm `else` cho trường hợp còn lại, hoặc `else if` để thử nhiều điều kiện theo thứ tự.

```cpp
if (temperature < 0) {
    std::cout << "Duoi diem dong\n";
} else if (temperature == 0) {
    std::cout << "Tai diem dong\n";
} else {
    std::cout << "Tren diem dong\n";
}
```

Các nhánh được xét từ trên xuống và chỉ nhánh phù hợp đầu tiên được thực hiện. Vì thế thứ tự quan trọng: nếu viết điều kiện tổng quát trước điều kiện hẹp hơn, nhánh hẹp có thể không bao giờ tới lượt. Dùng ngoặc nhọn ngay cả khi thân nhánh chỉ có một câu lệnh giúp cấu trúc rõ ràng và tránh lỗi khi thêm lệnh sau này.

### 5.2. Nhiều lựa chọn rời nhau với `switch`

**`switch` statement** (câu lệnh chọn theo giá trị) phù hợp khi một biểu thức được so với một số giá trị hằng rời nhau, thường là số nguyên hoặc `enum`. Mỗi nhánh bắt đầu bằng `case`; `default` xử lý giá trị không được liệt kê.

```cpp
switch (menu_choice) {
case 1:
    std::cout << "Tao moi\n";
    break;
case 2:
    std::cout << "Mo tep\n";
    break;
default:
    std::cout << "Lua chon khong hop le\n";
    break;
}
```

Trong `switch` truyền thống, `break` kết thúc nhánh hiện tại. Nếu bỏ quên, luồng thực thi có thể đi tiếp vào `case` kế tiếp; đây gọi là rơi xuyên nhánh. Chỉ bỏ `break` khi chủ ý gom nhiều nhãn hoặc cho phép luồng đi tiếp và đã làm rõ ý định. `switch` không thay thế tốt cho điều kiện khoảng như “nhỏ hơn 0”; trường hợp đó dùng `if`.

### 5.3. Lặp theo số lượt và theo điều kiện

**Loop** (vòng lặp) chạy lại một khối lệnh. `for` thường hợp với số lượt xác định hoặc biến đếm; `while` hợp khi cần lặp chừng nào một điều kiện còn đúng, nhưng chưa biết trước số lượt.

```cpp
for (int i = 0; i < 3; ++i) {
    std::cout << i << '\n';
}

int remaining = 3;
while (remaining > 0) {
    --remaining;
}
```

Vòng `for` đặt khởi tạo, điều kiện tiếp tục và bước cập nhật ngay trên một dòng. Với `while`, người viết phải tự bảo đảm có đường làm điều kiện trở thành sai, nếu không vòng lặp có thể chạy mãi. Kiểu `do-while` cũng tồn tại và luôn chạy thân ít nhất một lần; bài này tập trung vào `for` và `while` theo đề cương.

### 5.4. Duyệt từng phần tử

**Range-based for** (vòng `for` theo phạm vi) lần lượt lấy từng phần tử từ một vùng dữ liệu, chẳng hạn mảng hoặc `std::vector`, mà không cần tự quản lý chỉ số.

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> scores{7, 9, 6};
    for (const int score : scores) {
        std::cout << score << '\n';
    }
}
```

Dùng `const` khi chỉ đọc để thể hiện ý định và tránh sửa dữ liệu ngoài dự kiến. Vòng theo phạm vi giảm nguy cơ truy cập nhầm chỉ số, nhưng nếu bài toán cần vị trí phần tử hoặc xử lý hai phần tử lân cận, chỉ số hay iterator có thể phù hợp hơn.

### 5.5. Chọn cấu trúc theo bài toán

| Nhu cầu | Cấu trúc thường phù hợp | Lý do |
|---|---|---|
| Chọn theo điều kiện hoặc khoảng | `if` / `else if` | Cho phép biểu thức điều kiện tổng quát |
| Chọn một trong các giá trị rời nhau | `switch` | Gom các `case` quanh một biểu thức |
| Lặp với số lượt hoặc chỉ số rõ ràng | `for` | Điều kiện và bước cập nhật nằm cùng chỗ |
| Lặp đến khi điều kiện thay đổi | `while` | Điều kiện tiếp tục là trọng tâm |
| Đọc hoặc xử lý mọi phần tử | range-based `for` | Tránh tự tăng chỉ số và kiểm tra giới hạn |

Không có cấu trúc nào luôn tốt nhất. Hãy chọn cấu trúc làm cho điều kiện dừng, lựa chọn và dữ liệu được duyệt dễ nhìn thấy nhất.

### 5.6. `break`, `continue` và luồng điều khiển

**`break`** (thoát vòng lặp) kết thúc vòng lặp gần nhất ngay lập tức; trong `switch`, nó kết thúc nhánh `case`. **`continue`** (bỏ lượt hiện tại) bỏ phần còn lại của thân vòng lặp và chuyển sang lượt tiếp theo. Trong vòng `for`, bước cập nhật vẫn được thực hiện sau `continue`; trong `while`, chương trình quay lại kiểm tra điều kiện.

```cpp
for (int value = 1; value <= 8; ++value) {
    if (value == 3) {
        continue;
    }
    if (value == 7) {
        break;
    }
    std::cout << value << '\n';
}
```

Sơ đồ luồng tổng quát:

```mermaid
flowchart TD
    A["Bắt đầu lượt"] --> B["Kiểm tra điều kiện"]
    B -->|"Sai"| C["Kết thúc vòng lặp"]
    B -->|"Đúng"| D["Thực hiện thân vòng lặp"]
    D --> E["break: thoát ngay"]
    D --> F["continue: sang lượt kế"]
    D --> G["Cập nhật rồi kiểm tra lại"]
```

## 6. Giải thích chi tiết

### Điều kiện là hợp đồng của nhánh và vòng lặp

Một điều kiện nên nói rõ trường hợp chương trình đang nhận diện. Chẳng hạn, để chấp nhận điểm trong khoảng từ 0 đến 100, điều kiện hợp lệ là `score >= 0 && score <= 100`. Đừng dựa vào việc người dùng “chắc sẽ nhập đúng”; dữ liệu đầu vào có thể nằm ngoài miền dự kiến.

### Kiểm tra điều kiện biên

**Boundary case** (trường hợp biên) là tình huống ở mép miền dữ liệu hoặc cấu trúc, nơi lỗi thường bị bỏ sót. Với một khoảng đóng, hãy xét cả hai đầu mút và giá trị ngay ngoài mỗi đầu. Với vòng lặp, hãy xét dữ liệu rỗng, một phần tử, lượt đầu và lượt cuối. Ví dụ, điều kiện `i <= count` có thể làm truy cập chỉ số vượt giới hạn nếu chỉ số hợp lệ cuối cùng là `count - 1`.

> [!TIP] Tạo danh sách biên
> Trước khi viết mã, ghi ra trường hợp nhỏ nhất, lớn nhất, bằng ngưỡng và nằm ngoài ngưỡng. Với vòng lặp duyệt phần tử, thêm trường hợp không có phần tử nào và chỉ có một phần tử.

### Bảo đảm tiến triển và kết thúc

Mỗi vòng lặp cần một lý do kết thúc. Với `while (attempts < limit)`, hãy kiểm tra thân vòng lặp có cập nhật `attempts` hoặc có thể thoát bằng `break` hay không. Một điều kiện đúng mãi tạo vòng lặp vô hạn; một điều kiện sai ngay từ đầu khiến thân không chạy lần nào. Cả hai có thể hợp lệ trong một số thiết kế, nhưng phải chủ đích.

> [!WARNING] Kiểm tra bước cập nhật
> Khi dùng `continue` trong `while`, hãy chắc rằng đường đi đó vẫn cập nhật dữ liệu cần thiết trước khi quay lại điều kiện. Nếu không, cùng một lượt có thể lặp đi lặp lại mà không tiến triển.

### Chia bài toán thành các ca

Một chương trình xử lý nhiều ca nhập liệu có thể lặp lại quy trình: đọc, kiểm tra, phân loại, phản hồi. Tách rõ các bước giúp nhìn thấy dữ liệu nào được chấp nhận và dữ liệu nào bị từ chối. Nếu `std::cin` gặp dữ liệu không đọc được theo kiểu cần thiết, trạng thái luồng cũng phải được xử lý; không nên giả định mọi lần nhập đều thành công. Với chương trình nhập liệu cơ bản, có thể phát hiện lỗi bằng `if (!(std::cin >> value))` rồi kết thúc hoặc báo lỗi phù hợp.

## 7. Ví dụ minh họa

Giả sử một chương trình đọc các số nguyên cho đến khi gặp số âm. Nó đếm bao nhiêu giá trị không âm đã nhập và tính tổng. Số âm là dấu hiệu dừng, không được tính vào kết quả. Nếu dữ liệu nhập không phải số nguyên, chương trình báo lỗi.

```cpp
#include <iostream>

int main() {
    int value{};
    int count = 0;
    long long total = 0;

    while (true) {
        std::cout << "Nhap so nguyen (so am de dung): ";
        if (!(std::cin >> value)) {
            std::cerr << "Du lieu khong hop le\n";
            return 1;
        }
        if (value < 0) {
            break;
        }
        ++count;
        total += value;
    }

    std::cout << "So gia tri: " << count << '\n';
    std::cout << "Tong: " << total << '\n';
}
```

Lý do thiết kế từng bước:

1. `while (true)` biểu thị chưa biết trước có bao nhiêu ca nhập; chương trình chờ đến dấu hiệu dừng.
2. Phép đọc nằm trong điều kiện `if`. Nếu nhập thất bại, chương trình phản hồi và kết thúc với mã lỗi.
3. Kiểm tra `value < 0` trước khi cập nhật bộ đếm và tổng. Vì vậy số âm chỉ làm tín hiệu dừng.
4. Số 0 được tính là một giá trị không âm. Nếu không nhập số nào trước dấu dừng, `count` và `total` vẫn bằng 0.
5. `long long` dùng cho tổng để có miền biểu diễn rộng hơn `int`, nhưng vẫn có giới hạn; ứng dụng cần cân nhắc miền dữ liệu thực tế và nguy cơ tràn số.

Các trường hợp cần tự rà soát gồm: dừng ngay bằng số âm, nhập số 0, nhập một số dương, nhiều số dương, và nhập ký tự không phải số. Đây là các ca kiểm tra hành vi, không phải số liệu hiệu năng.

## 8. Thực hành

Viết chương trình đọc các số nguyên không âm cho đến khi người dùng nhập `-1`. Bỏ qua các số âm khác bằng `continue`. Với số từ 0 đến 100, in `hop le`; với số lớn hơn 100, in `vuot nguong`. Khi kết thúc, in số lượng giá trị hợp lệ đã đọc. Nếu phép nhập thất bại, báo lỗi và kết thúc.

- [ ] Dùng vòng lặp phù hợp khi chưa biết số lượt nhập.
- [ ] Xử lý `-1` trước khi áp dụng quy tắc cho số âm khác.
- [ ] Dùng `continue` để bỏ qua số âm khác.
- [ ] Kiểm tra dữ liệu không đọc được và trường hợp kết thúc ngay ở lần nhập đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    int value{};
    int valid_count = 0;

    while (true) {
        if (!(std::cin >> value)) {
            std::cerr << "Du lieu khong hop le\n";
            return 1;
        }
        if (value == -1) {
            break;
        }
        if (value < 0) {
            continue;
        }
        ++valid_count;
        if (value <= 100) {
            std::cout << "hop le\n";
        } else {
            std::cout << "vuot nguong\n";
        }
    }
    std::cout << "So gia tri hop le: " << valid_count << '\n';
}
```

`-1` được xét trước nhánh số âm để kết thúc; các số âm khác bị bỏ qua. `continue` ở đây an toàn vì vòng lặp không có bước cập nhật riêng cần thực hiện trước lượt kế tiếp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `=` với `==`** — `=` gán giá trị, còn `==` so sánh hai giá trị; biểu thức điều kiện thường cần phép so sánh.
- **Nhầm `break` với `continue`** — `break` rời khỏi vòng lặp, còn `continue` chỉ bỏ phần còn lại của lượt hiện tại.
- **Nhầm điều kiện dừng với điều kiện tiếp tục** — `while (x < limit)` tiếp tục khi biểu thức đúng; hãy viết điều kiện theo đúng nghĩa đó.
- **Nhầm chỉ số cuối với số phần tử** — vùng có `count` phần tử thường có chỉ số từ `0` đến `count - 1`; dùng điều kiện `i < count` khi duyệt theo chỉ số.

## 10. Giải thích bằng lời của bạn

Hãy tự viết bốn câu vào ghi chú cá nhân:

1. `if` khác `switch` ở kiểu lựa chọn nào?
2. Khi nào `for`, `while` và range-based `for` làm ý định dễ đọc hơn?
3. `break` và `continue` ảnh hưởng tới lượt lặp hiện tại ra sao?
4. Bạn sẽ kiểm tra những trường hợp biên nào trước khi tin rằng một vòng lặp đúng?

## 11. Câu hỏi ôn tập

### Câu 1

Khi cần phân loại một giá trị theo các khoảng như âm, bằng không và dương, cấu trúc nào thường thể hiện ý định rõ nhất?

A. `if` / `else if` với biểu thức điều kiện  
B. `switch` với một `case` cho mọi số có thể nhập  
C. Range-based `for` dù không có vùng dữ liệu để duyệt  
D. `break` đứng riêng bên ngoài vòng lặp  

**Đáp án:** A. **Giải thích:** `if` biểu đạt điều kiện khoảng. `switch` phù hợp hơn với các giá trị rời nhau; hai lựa chọn còn lại không thực hiện phân loại này.

### Câu 2

Khi cần xử lý một trong vài mã lựa chọn nguyên đã biết, cấu trúc nào là lựa chọn tự nhiên?

A. `while` với điều kiện luôn sai  
B. `switch` với các `case` và nhánh `default`  
C. `continue` bên ngoài một vòng lặp  
D. `for` lặp đến khi người dùng nhập mọi mã  

**Đáp án:** B. **Giải thích:** `switch` tổ chức các lựa chọn rời nhau và có thể dùng `default` cho mã ngoài danh sách. Các cấu trúc khác không diễn tả trực tiếp lựa chọn này.

### Câu 3

Khi cần đọc từng phần tử của một `std::vector` mà không cần chỉ số, cách nào thường gọn và ít nguy cơ sai giới hạn?

A. `switch` trên từng giá trị của vector  
B. `while` không có điều kiện dừng  
C. Range-based `for`  
D. `break` trước khi truy cập phần tử  

**Đáp án:** C. **Giải thích:** Range-based `for` lần lượt duyệt các phần tử trong vùng. Các phương án khác không thực hiện việc duyệt an toàn theo ý định nêu ra.

### Câu 4

Điều gì xảy ra khi `continue` được thực hiện bên trong vòng `for`?

A. Chương trình thoát khỏi toàn bộ hàm.  
B. Vòng lặp kết thúc ngay lập tức.  
C. Chương trình chạy lại phần khởi tạo của `for`.  
D. Bỏ phần thân còn lại, rồi chuyển tới bước cập nhật và lượt kế tiếp.  

**Đáp án:** D. **Giải thích:** `continue` bỏ phần thân còn lại của lượt hiện tại. Trong `for`, bước cập nhật vẫn diễn ra trước lần kiểm tra tiếp theo; `break` mới kết thúc vòng lặp.

### Câu 5

Chọn các nhận định đúng về kiểm tra điều kiện biên (chọn nhiều).

A. Nên xét đầu mút của khoảng được chấp nhận.  
B. Có thể bỏ qua trường hợp dữ liệu rỗng vì vòng lặp sẽ tự sửa dữ liệu.  
C. Với vòng lặp duyệt phần tử, nên xét trường hợp chỉ có một phần tử.  
D. Điều kiện `i <= count` luôn an toàn khi chỉ số bắt đầu từ 0.  

**Đáp án:** A, C. **Giải thích:** Đầu mút và vùng chỉ có một phần tử là các ca dễ làm lộ lỗi biên. Dữ liệu rỗng vẫn cần được cân nhắc; `i <= count` có thể vượt chỉ số cuối hợp lệ `count - 1`.

### Câu 6

Đúng hay sai: Trong vòng `while`, nếu mọi đường đi qua thân đều không làm điều kiện trở thành sai và không thoát vòng, chương trình có thể lặp vô hạn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Vòng `while` kiểm tra điều kiện trước mỗi lượt. Nếu điều kiện luôn đúng và không có lối thoát, vòng lặp tiếp tục mãi.

### Câu 7

Giả sử chương trình nhận số nguyên cho đến khi gặp số âm, nhưng chỉ muốn cộng các số không âm. Vì sao cần kiểm tra số âm trước khi cập nhật tổng?

**Đáp án:** Cần nhận diện số âm như tín hiệu kết thúc trước khi cộng. Nếu cập nhật tổng trước, giá trị đánh dấu dừng sẽ bị tính vào kết quả dù bài toán quy định không tính.

## 12. Tóm tắt kiến thức

- Dùng `if` cho điều kiện tổng quát và khoảng; dùng `switch` cho các giá trị rời nhau.
- Dùng `for` khi số lượt hoặc chỉ số rõ ràng, `while` khi điều kiện quyết định lúc dừng, và range-based `for` để duyệt từng phần tử.
- `break` kết thúc vòng lặp gần nhất; `continue` bỏ phần còn lại của lượt hiện tại.
- Kiểm tra đầu mút, dữ liệu rỗng, một phần tử, dữ liệu không hợp lệ và khả năng vòng lặp không tiến triển.
- Tách việc đọc, kiểm tra, phân loại và phản hồi để chương trình xử lý nhiều ca nhập liệu có trật tự.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- C++ Language: Statements

## 14. Bài học tiếp theo

Tiếp tục với [Hàm, tham số và thiết kế giao diện](./02-ham-tham-so-va-thiet-ke-giao-dien.md) để tách các bước xử lý thành những phần có tên rõ ràng và dễ tái sử dụng.
