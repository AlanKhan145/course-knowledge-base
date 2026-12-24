---
id: "cpp--15"
title: "Toán tử, biểu thức và ép kiểu"
description: "Vận dụng toán tử, thứ tự đánh giá và chuyển kiểu để viết phép tính C++ rõ ràng, đúng và an toàn."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "toan-tu", "ep-kieu"]
objectives:
  - "Giải thích cách nhóm toán tử theo độ ưu tiên và tính kết hợp."
  - "So sánh phép chia nguyên với phép chia thực và dự đoán kết quả biểu thức."
  - "Vận dụng toán tử số học, so sánh, logic, gán và tăng giảm trong C++."
  - "Chọn cách chuyển kiểu tường minh phù hợp và tránh tràn số, chia cho không, cùng hành vi không xác định."
prerequisites:
  - "Nhập xuất và định dạng với iostream"
assessment: true
---

# Toán tử, biểu thức và ép kiểu

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn đọc và xây dựng biểu thức C++ sao cho hiểu rõ thứ tự phép tính, kiểu kết quả và giới hạn của dữ liệu. Đây là nền tảng để các chương trình tính toán cho kết quả đúng và tránh lỗi khó phát hiện.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở các bài trước, bạn đã khai báo biến, nhập dữ liệu và in kết quả. Bước tiếp theo là kết hợp dữ liệu bằng toán tử để tạo biểu thức. Chỉ nhìn các ký hiệu như `*`, `/`, `&&` chưa đủ: cần biết toán hạng thuộc kiểu nào, phép nào được thực hiện trước và giá trị có nằm trong miền biểu diễn hay không. Bài này nối kiến thức về biến và iostream với các phép tính trong chương trình, trước khi chuyển sang rẽ nhánh và vòng lặp.

## 2. Mục tiêu học tập

- [ ] Giải thích cách nhóm toán tử theo độ ưu tiên và tính kết hợp.
- [ ] So sánh phép chia nguyên với phép chia thực và dự đoán kết quả biểu thức.
- [ ] Vận dụng toán tử số học, so sánh, logic, gán và tăng giảm trong C++.
- [ ] Chọn cách chuyển kiểu tường minh phù hợp và tránh tràn số, chia cho không, cùng hành vi không xác định.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Nhập xuất và định dạng với iostream](./04-nhap-xuat-va-dinh-dang-voi-iostream.md). Bạn cần nhớ biến có kiểu, chẳng hạn `int` thường dùng cho số nguyên và `double` dùng cho số thực dấu phẩy động; `std::cin` đọc dữ liệu và `std::cout` hiển thị dữ liệu. Kiểu của toán hạng ảnh hưởng đến phép tính và kiểu kết quả.

## 4. Thử đoán trước

1. Với hai biến `int` có giá trị 7 và 2, `7 / 2` cho kết quả nào?
2. Biểu thức `2 + 3 * 4` được nhóm thành phép tính nào trước?
3. Nếu muốn chia hai số nguyên nhưng giữ phần lẻ, bạn có thể thay đổi điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Toán tử và biểu thức

**Operator** (toán tử) là ký hiệu hoặc từ khóa chỉ phép thao tác; các giá trị mà phép toán nhận vào là **operand** (toán hạng). **Expression** (biểu thức) kết hợp toán hạng và toán tử để tạo ra một giá trị, hoặc trong một số trường hợp gây ra tác dụng phụ như cập nhật biến.

Ví dụ, trong `area = pi * radius * radius`, `*` là toán tử nhân, `pi` và `radius` là toán hạng, còn toàn bộ vế phải là biểu thức. Dấu `=` gán giá trị biểu thức cho `area`.

### 5.2. Nhóm toán tử thường dùng

| Nhóm | Toán tử tiêu biểu | Ý nghĩa |
|---|---|---|
| Số học | `+`, `-`, `*`, `/`, `%` | Cộng, trừ, nhân, chia, phần dư nguyên |
| So sánh | `==`, `!=`, `<`, `>`, `<=`, `>=` | So sánh và tạo kết quả logic |
| Logic | `&&`, `\|\|`, `!` | AND, OR, phủ định; có đánh giá ngắn mạch |
| Gán | `=`, `+=`, `-=`, `*=`, `/=` | Gán mới hoặc cập nhật dựa trên giá trị cũ |
| Tăng giảm | `++`, `--` | Tăng hoặc giảm một đơn vị |

Toán tử `%` áp dụng cho kiểu số nguyên; không dùng nó để lấy phần dư của hai `double`. Toán tử so sánh tạo giá trị `bool`, tức `true` hoặc `false`. Với số thực, so sánh bằng chính xác có thể không phù hợp vì biểu diễn nhị phân có sai số; cách kiểm tra gần bằng sẽ được xử lý tùy yêu cầu của chương trình.

### 5.3. Độ ưu tiên và tính kết hợp

**Precedence** (độ ưu tiên) quyết định nhóm toán tử nào được xử lý trước trong biểu thức. **Associativity** (tính kết hợp) quyết định cách nhóm các toán tử cùng độ ưu tiên. Chúng quy định cách phân tích biểu thức, không phải lời hứa rằng mọi phép toán được thực thi theo một thứ tự tùy ý cụ thể.

Ví dụ `2 + 3 * 4` được hiểu là `2 + (3 * 4)`, do phép nhân ưu tiên cao hơn phép cộng. Các phép nhân liên tiếp nhóm từ trái sang phải: `a * b / c` tương đương `(a * b) / c`. Gán nhóm từ phải sang trái: `a = b = 5` tương đương `a = (b = 5)`.

```mermaid
flowchart TD
    A["Đọc toán tử"] --> B["Áp dụng độ ưu tiên"]
    B --> C["Dùng tính kết hợp khi cùng mức"]
    C --> D["Thêm ngoặc để làm rõ ý định"]
    D --> E["Kiểm tra kiểu và miền giá trị"]
```

Dùng ngoặc khi muốn thay đổi cách nhóm hoặc khi biểu thức khó đọc. Chẳng hạn `(a + b) * c` thể hiện rõ phép cộng cần hoàn thành trước. Ngoặc cũng giảm nguy cơ người đọc hiểu nhầm, dù không làm phép tính tự động an toàn hơn.

### 5.4. Chia nguyên và chia thực

Khi cả hai toán hạng của `/` là số nguyên, C++ thực hiện chia nguyên và bỏ phần lẻ theo hướng về 0. Vì vậy `7 / 2` cho `3`, còn `-7 / 2` cho `-3`. Nếu một toán hạng là số thực, phép chia là phép chia số thực: `7.0 / 2` cho giá trị số thực tương ứng với 3.5.

Chia cho số 0 là lỗi nghiêm trọng: phép chia số nguyên cho 0 có hành vi không xác định; phép chia dấu phẩy động có quy tắc riêng theo môi trường và không nên dùng để thay thế kiểm tra đầu vào. Luôn bảo đảm mẫu số hợp lệ trước khi chia.

### 5.5. Chuyển kiểu

**Implicit conversion** (chuyển kiểu ngầm định) xảy ra khi ngôn ngữ tự chuyển một giá trị để phép toán hoặc phép gán có kiểu phù hợp. Ví dụ, trong `double result = 7 / 2;`, phép chia đã diễn ra giữa hai số nguyên trước khi `3` được chuyển thành `3.0`. Việc gán sang `double` không khôi phục phần lẻ đã mất.

**Explicit conversion** (chuyển kiểu tường minh) là khi lập trình viên chỉ định chuyển đổi. Trong C++ hiện đại, `static_cast<double>(a) / b` thể hiện rõ mục đích cho phép chia thực. Chuyển kiểu không làm dữ liệu nguồn lớn hơn hay chính xác hơn một cách kỳ diệu: chuyển một số thực sang `int` loại bỏ phần lẻ theo hướng về 0; chuyển số ngoài miền biểu diễn có thể dẫn tới kết quả không an toàn hoặc không xác định tùy kiểu và phép chuyển.

### 5.6. Tác dụng phụ và đánh giá ngắn mạch

`x++` tăng `x` lên một sau khi biểu thức dùng giá trị cũ; `++x` tăng trước rồi biểu thức dùng giá trị mới. Khi chỉ cần tăng biến, biểu thức riêng `++x;` dễ đọc hơn. Tránh nhồi nhiều thay đổi của cùng một biến vào một biểu thức, vì thứ tự đánh giá có thể không bảo đảm như bạn kỳ vọng.

Toán tử `&&` và `||` đánh giá ngắn mạch: với `&&`, nếu vế trái sai thì vế phải không cần đánh giá; với `||`, nếu vế trái đúng thì vế phải không cần đánh giá. Điều này hữu ích để kiểm tra điều kiện trước khi truy cập hoặc chia, nhưng điều kiện phải được viết theo đúng thứ tự an toàn.

## 6. Giải thích chi tiết

### Kiểu quyết định phép toán

Xét biểu thức `miles + yards / 1760.0`. Vì `1760.0` là số thực, phép chia `yards / 1760.0` là chia thực dù `yards` là `int`. Kết quả số thực sau đó được cộng với `miles`; kết quả toàn biểu thức là số thực. Trong ví dụ quãng đường marathon, hệ số `1.609` cũng là số thực, nên phép nhân giữ phần lẻ.

Nếu viết `yards / 1760`, cả hai toán hạng là số nguyên và phần lẻ bị bỏ trước khi cộng. Đây là lỗi thường gặp: kết quả cuối có thể mang kiểu `double` mà vẫn sai vì một bước trung gian đã chia nguyên.

> [!TIP] Làm rõ kiểu
> Khi phép tính cần phần lẻ, hãy chuyển ít nhất một toán hạng trước phép chia, ví dụ `static_cast<double>(yards) / 1760`. Viết rõ kiểu giúp người đọc thấy ý định ngay tại chỗ.

### Tránh tràn và giá trị không hợp lệ

Phép cộng, trừ hoặc nhân số nguyên có dấu vượt miền biểu diễn gây hành vi không xác định. Không dựa vào việc máy tính “quay vòng” để xử lý. Với số thực, giá trị có thể vượt miền biểu diễn hoặc mất độ chính xác; kiểm tra giới hạn vẫn cần thiết nếu dữ liệu có thể lớn.

Trước khi chia, kiểm tra mẫu số khác không. Trước khi chuyển số thực thành số nguyên, xác định phần lẻ có được phép bỏ hay không và giá trị nằm trong miền của kiểu đích. Không dùng phép ép kiểu để che lỗi dữ liệu.

> [!WARNING] Kiểm tra phép tính
> Đừng đặt nhiều phép tăng giảm của cùng biến trong một biểu thức như `i++ + ++i`. C++ không bảo đảm thứ tự đánh giá bạn có thể đang ngầm giả định; một số cách viết gây hành vi không xác định. Tách thành câu lệnh riêng và dùng trạng thái rõ ràng.

### Phân biệt độ ưu tiên với thứ tự thực thi

Độ ưu tiên cho biết biểu thức được nhóm ra sao. Chẳng hạn `a + b * c` có cấu trúc `a + (b * c)`. Nhưng ở các biểu thức có lời gọi hàm hoặc tác dụng phụ, không nên suy luận rằng toán hạng trái luôn được thực hiện trước toán hạng phải nếu quy tắc ngôn ngữ không bảo đảm. Cách an toàn cho người mới là tránh tác dụng phụ trong biểu thức phức tạp và tách thao tác thành các câu lệnh.

## 7. Ví dụ minh họa

Giả sử chương trình tính số km từ quãng đường marathon gồm 26 dặm và 385 yard, dùng công thức chuyển đổi `1.609 * (miles + yards / 1760.0)`. Ta muốn hiểu vì sao có `.0` và cách C++ nhóm phép tính.

```cpp
#include <iostream>

int main() {
    int miles = 26;
    int yards = 385;
    double kilometers = 1.609 * (miles + yards / 1760.0);

    std::cout << kilometers << '\n';
}
```

Bước 1: ngoặc buộc cộng dặm với phần dặm từ yard trước khi nhân hệ số. Bước 2: `yards / 1760.0` dùng phép chia thực vì mẫu số là `double`; phần lẻ được giữ. Bước 3: `miles` được chuyển ngầm định sang kiểu số thực trong phép cộng. Bước 4: nhân với `1.609` cho kết quả `double`. Số thập phân cụ thể khi in phụ thuộc cách định dạng đầu ra; không cần giả định một số chữ số cố định.

Nếu thay `1760.0` bằng `1760`, phép chia bên trong trở thành chia nguyên và phần lẻ mất trước khi cộng. Việc biến nhận kết quả là `double` không sửa được phần đã mất.

## 8. Thực hành

Viết chương trình C++ nhận hai số nguyên `numerator` và `denominator`, sau đó in thương thực. Chương trình cần từ chối mẫu số bằng 0. Tự quyết định thông báo lỗi; không cần định dạng số chữ số cụ thể.

- [ ] Khai báo dữ liệu với kiểu phù hợp.
- [ ] Kiểm tra `denominator` khác 0 trước phép chia.
- [ ] Chuyển kiểu tường minh ít nhất một toán hạng trước khi chia.
- [ ] Dùng ngoặc hoặc tên biến trung gian để biểu thức rõ ràng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    int numerator{};
    int denominator{};
    std::cin >> numerator >> denominator;

    if (denominator == 0) {
        std::cout << "Khong the chia cho 0\n";
        return 1;
    }

    const double quotient = static_cast<double>(numerator) / denominator;
    std::cout << quotient << '\n';
}
```

Kiểm tra mẫu số diễn ra trước phép chia. Chuyển `numerator` thành `double` khiến phép toán dùng chia thực; không cần ép cả hai toán hạng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ ưu tiên với thứ tự thực thi** — độ ưu tiên quyết định cách nhóm toán tử; nó không phải quy tắc chung rằng mọi toán hạng có tác dụng phụ được chạy trái trước phải.
- **Nhầm kết quả `double` với phép chia thực** — kiểu biến nhận không thay đổi kiểu phép chia đã diễn ra; hãy chuyển kiểu trước dấu `/`.
- **Nhầm `=` với `==`** — `=` gán giá trị, còn `==` so sánh hai giá trị và tạo `bool`.
- **Nhầm ép kiểu là kiểm tra an toàn** — `static_cast` thể hiện chuyển đổi, nhưng không tự kiểm tra miền giá trị hay ngăn mất phần lẻ.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích toán tử, toán hạng và biểu thức bằng một ví dụ tự chọn.
2. Vì sao `7 / 2` và `7.0 / 2` có thể cho kết quả khác nhau?
3. Độ ưu tiên và tính kết hợp giúp bạn đọc biểu thức như thế nào?
4. Khi nào bạn sẽ dùng `static_cast`, và cần kiểm tra điều gì trước khi chuyển kiểu?

## 11. Câu hỏi ôn tập

### Câu 1

Biểu thức `2 + 3 * 4` được nhóm như thế nào?

A. `(2 + 3) * 4`  
B. `2 + (3 * 4)`  
C. `(2 * 3) + 4`  
D. `2 * (3 + 4)`  

**Đáp án:** B. **Giải thích:** Phép nhân có độ ưu tiên cao hơn phép cộng, nên `3 * 4` được nhóm trước.

### Câu 2

Hai biến `int` lần lượt có giá trị 7 và 2. Kết quả của `7 / 2` trong phép chia số nguyên là gì?

A. `3`  
B. `3.5`  
C. `4`  
D. Lỗi biên dịch trong mọi trường hợp  

**Đáp án:** A. **Giải thích:** Chia hai số nguyên cho thương nguyên, phần lẻ bị bỏ theo hướng về 0.

### Câu 3

Cách nào khiến phép chia giữa `a` và `b` kiểu `int` thực hiện bằng số thực?

A. `a / b` rồi gán kết quả vào `double`  
B. `static_cast<double>(a) / b`  
C. `static_cast<int>(a / b)`  
D. `a % b` rồi đổi tên biến kết quả  

**Đáp án:** B. **Giải thích:** Chuyển một toán hạng trước phép chia khiến phép chia dùng kiểu số thực; gán kết quả chia nguyên sang `double` không khôi phục phần lẻ.

### Câu 4

Toán tử nào tạo kết quả kiểu `bool` khi so sánh hai giá trị?

A. `+=`  
B. `++`  
C. `<=`  
D. `/`  

**Đáp án:** C. **Giải thích:** `<=` là toán tử so sánh và trả về đúng hoặc sai.

### Câu 5

(chọn nhiều) Chọn các phát biểu đúng về toán tử logic trong C++.

A. `&&` có thể bỏ qua vế phải khi vế trái sai  
B. `||` luôn đánh giá cả hai vế  
C. `!` đảo giá trị logic của toán hạng  
D. `&&` và `||` đều có thể đánh giá ngắn mạch  

**Đáp án:** A, C, D. **Giải thích:** `&&` dừng khi vế trái sai, `||` dừng khi vế trái đúng, và `!` phủ định giá trị logic.

### Câu 6

Đúng hay sai: `double result = 7 / 2;` giữ phần lẻ của phép chia vì `result` có kiểu `double`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai toán hạng là số nguyên nên phép chia nguyên diễn ra trước khi kết quả được chuyển sang `double`.

### Câu 7

Vì sao nên tránh viết nhiều phép tăng giảm của cùng một biến trong một biểu thức?

A. Vì `++` và `--` chỉ dùng được với biến kiểu `double`  
B. Vì biểu thức có thể khó đọc và thứ tự tác dụng phụ không như giả định  
C. Vì toán tử tăng giảm luôn làm chương trình không biên dịch  
D. Vì phép tăng giảm không thể đứng trong biểu thức  

**Đáp án:** B. **Giải thích:** Tách các cập nhật giúp tránh phụ thuộc vào thứ tự đánh giá không được bảo đảm và làm ý định dễ hiểu hơn.

### Câu 8

Nêu hai điều cần kiểm tra để một phép chia số nguyên an toàn và giải thích cách giữ phần lẻ khi cần.

**Đáp án:** Cần bảo đảm mẫu số khác không và phép tính không vượt giới hạn kiểu số nguyên. Nếu cần giữ phần lẻ, chuyển ít nhất một toán hạng sang kiểu số thực trước khi chia.

## 12. Tóm tắt kiến thức

- Toán tử kết hợp các toán hạng thành biểu thức; kiểu toán hạng ảnh hưởng kiểu và cách tính kết quả.
- Độ ưu tiên và tính kết hợp quyết định cách nhóm biểu thức; dùng ngoặc để làm rõ ý định.
- Chia hai số nguyên là chia nguyên; muốn chia thực, chuyển kiểu trước phép chia.
- Toán tử so sánh trả về `bool`; `&&` và `||` có đánh giá ngắn mạch.
- Chuyển kiểu tường minh làm rõ ý định nhưng không tự ngăn tràn, chia cho 0 hay mất dữ liệu.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ operator precedence
- C++ implicit conversions
- C++ arithmetic operators
- C++ Core Guidelines

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Dữ liệu và biểu thức](./06-on-tap-du-lieu-va-bieu-thuc.md) để củng cố cách chọn kiểu, đọc biểu thức và kiểm tra kết quả trước khi học điều khiển luồng.
