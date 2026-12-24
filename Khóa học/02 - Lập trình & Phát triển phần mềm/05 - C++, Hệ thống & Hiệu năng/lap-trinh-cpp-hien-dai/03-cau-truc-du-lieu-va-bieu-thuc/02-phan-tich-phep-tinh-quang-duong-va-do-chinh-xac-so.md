---
id: "cpp--12"
title: "Phân tích phép tính quãng đường và độ chính xác số"
description: "Phân tích cách đổi dặm và yard sang kilômét, chọn phép chia phù hợp và nhận biết giới hạn của số thực trong C++."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "so-hoc", "do-chinh-xac"]
objectives:
  - "Giải thích được cách kết hợp dặm và yard trước khi đổi sang kilômét."
  - "Phân biệt được phép chia nguyên và phép chia có phần thập phân trong biểu thức C++."
  - "Phân tích được vai trò của đơn vị, kiểu số và độ chính xác khi tính toán."
  - "Vận dụng được công thức để viết và kiểm tra chương trình C++ tính quãng đường."
prerequisites:
  - "Đọc chương trình tính diện tích và chuyển ví dụ sang C++"
assessment: true
---

# Phân tích phép tính quãng đường và độ chính xác số

> [!SUMMARY] Tóm tắt nhanh
> Bài học phân tích công thức đổi quãng đường marathon từ dặm và yard sang kilômét, đồng thời chỉ ra vì sao kiểu dữ liệu và phép chia ảnh hưởng đến kết quả. Hiểu những điều này giúp bạn tránh lỗi số học âm thầm trước khi đi sâu vào kiểu dữ liệu, biến và hằng.

## 1. Tổng quan

Một chương trình tính toán có thể biên dịch và chạy đúng cú pháp nhưng vẫn cho kết quả sai nếu biểu thức không phản ánh đúng đơn vị hoặc cách chia mong muốn. Ta dùng ví dụ quãng đường marathon: 26 dặm và 385 yard, đổi sang kilômét. Trọng tâm là đọc từng phần của biểu thức, không chỉ nhìn con số cuối. Bài này nối tiếp việc đọc chương trình tính diện tích và chuyển ví dụ sang C++, rồi chuẩn bị cho bài về kiểu dữ liệu, biến và hằng trong C++.

## 2. Mục tiêu học tập

- [ ] Giải thích được cách kết hợp dặm và yard trước khi đổi sang kilômét.
- [ ] Phân biệt được phép chia nguyên và phép chia có phần thập phân trong biểu thức C++.
- [ ] Phân tích được vai trò của đơn vị, kiểu số và độ chính xác khi tính toán.
- [ ] Vận dụng được công thức để viết và kiểm tra chương trình C++ tính quãng đường.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Đọc chương trình tính diện tích và chuyển ví dụ sang C++](./01-doc-chuong-trinh-tinh-dien-tich-va-chuyen-vi-du.md). Bài này dùng lại cách theo dõi dữ liệu đầu vào, biểu thức và kết quả đầu ra.

Hai ý cần nhớ: biểu thức được tính theo quy tắc ưu tiên toán tử và dấu ngoặc; mỗi số trong chương trình có một kiểu biểu diễn, ảnh hưởng đến cách phép toán được thực hiện. Ta sẽ thấy rõ điều đó với phép chia.

## 4. Thử đoán trước

1. Nếu viết `385 / 1760` với cả hai toán hạng là số nguyên, kết quả có giữ phần lẻ không?
2. Vì sao công thức cần đổi yard sang dặm trước khi nhân với hệ số kilômét trên dặm?
3. Nếu biến kết quả là `double`, điều đó có đảm bảo mọi phép tính trước đó đều giữ phần thập phân không?

## 5. Kiến thức cốt lõi

### 5.1. Tách bài toán thành các bước có đơn vị

Theo chương trình ví dụ, quãng đường gồm `miles = 26` dặm và `yards = 385` yard. Một dặm bằng 1760 yard; một dặm xấp xỉ 1.609 kilômét. Trước hết đổi yard sang dặm, cộng với số dặm đã có, rồi đổi tổng dặm sang kilômét:

$$\text{kilômét} = 1.609 \times \left(\text{dặm} + \frac{\text{yard}}{1760}\right)$$

Đơn vị giúp ta kiểm tra công thức. Trong ngoặc, cả hai số hạng đều là dặm. Nhân với hệ số kilômét trên dặm thì dặm triệt tiêu, còn lại kilômét.

### 5.2. Đọc biểu thức từ trong ra ngoài

Biểu thức C trong ví dụ là `1.609 * (miles + yards / 1760.0)`. Dấu ngoặc yêu cầu tính tổng trong ngoặc trước phép nhân bên ngoài. Trong ngoặc, phép chia được thực hiện trước phép cộng. Số `1760.0` có phần thập phân, nên phép chia giữa `yards` và số thực cho một kết quả có thể giữ phần lẻ.

Nếu thay `1760.0` bằng `1760`, cả hai toán hạng của phép chia đều là số nguyên. Khi đó phép chia nguyên bỏ phần lẻ trước khi kết quả được cộng với `miles`. Gán kết quả cuối vào biến số thực không thể khôi phục phần lẻ đã bị bỏ.

### 5.3. C từ ví dụ và cách viết C++ hiện đại

Chương trình nguồn dùng `#include <stdio.h>`, `int main(void)`, biến `double`, `printf` và `return 0`. Trong C++ hiện đại, có thể diễn đạt cùng phép tính bằng `iostream` và `int main()`:

```cpp
#include <iostream>

int main() {
    int miles = 26;
    int yards = 385;
    double kilometers = 1.609 * (miles + yards / 1760.0);

    std::cout << "A marathon is " << kilometers << " kilometers.\n";
}
```

`double` được dùng cho đại lượng có thể có phần lẻ. Số `1760.0` làm phép chia trở thành phép chia số thực. Các quy tắc kiểu cụ thể sẽ được học kỹ hơn ở bài kế tiếp; ở đây, hãy quan sát cách viết số và kiểu của biến cùng nhau quyết định kết quả.

### 5.4. Hai phép chia, hai ý nghĩa

| Biểu thức | Kiểu phép chia | Hệ quả |
|---|---|---|
| `385 / 1760` | Hai toán hạng nguyên | Phần lẻ bị bỏ trong phép chia nguyên |
| `385 / 1760.0` | Có toán hạng số thực | Kết quả có thể chứa phần lẻ |
| `static_cast<double>(385) / 1760` | Chuyển một toán hạng sang số thực | Kết quả có thể chứa phần lẻ |

### 5.5. Luồng tính toán

```mermaid
flowchart LR
    A["26 dặm"] --> C["Cộng thành tổng dặm"]
    B["385 yard"] --> D["Chia 1760.0"]
    D --> C
    C --> E["Nhân 1.609"]
    E --> F["Quãng đường kilômét"]
```

### 5.6. Độ chính xác không đồng nghĩa với số chữ số in ra

**Floating-point** (số dấu phẩy động) là cách biểu diễn gần đúng nhiều giá trị thực trong máy tính. Nhiều phân số thập phân không có biểu diễn nhị phân hữu hạn, vì vậy kết quả tính có thể gần đúng. `double` thường phù hợp cho tính toán thông thường cần phần lẻ, nhưng không biến phép đo xấp xỉ thành chính xác tuyệt đối.

Trong ví dụ, hệ số 1.609 đã là một hệ số đổi gần đúng. Hiển thị nhiều chữ số sau dấu thập phân không làm dữ liệu đầu vào chính xác hơn. Định dạng đầu ra và độ chính xác nội tại là hai việc khác nhau.

## 6. Giải thích chi tiết

### Đừng chỉ nhìn kiểu biến đích

Hãy xét `double fraction = 385 / 1760;`. Vế phải được tính trước khi gán. Do cả hai toán hạng đều nguyên, phép chia nguyên diễn ra trước; sau đó kết quả nguyên mới được chuyển thành `double`. Muốn giữ phần lẻ, ít nhất một toán hạng phải là số thực tại chính phép chia, chẳng hạn `1760.0`, hoặc chuyển kiểu tường minh.

> [!TIP] Kiểm tra đơn vị
> Viết đơn vị cạnh từng đại lượng khi lập công thức. Nếu cộng hai đại lượng khác đơn vị hoặc hệ số đổi không triệt tiêu đơn vị mong muốn, hãy sửa mô hình trước khi viết mã.

### Chọn cách biểu diễn có chủ đích

Dùng số nguyên khi đại lượng đếm được theo đơn vị rời rạc và phép tính cần chính xác theo đơn vị đó. Dùng số dấu phẩy động cho đại lượng liên tục hoặc khi cần biểu diễn phần lẻ gần đúng. Với tiền tệ hoặc dữ liệu cần quy tắc làm tròn chặt chẽ, thường nên biểu diễn bằng đơn vị nhỏ nhất nguyên (chẳng hạn xu) thay vì dựa vào số dấu phẩy động; lựa chọn cụ thể phụ thuộc yêu cầu.

> [!WARNING] Gán vào `double` chưa đủ
> Nếu phép chia nguyên đã làm mất phần lẻ, nhận kết quả vào `double` chỉ đổi kiểu của kết quả đã mất thông tin. Hãy kiểm tra kiểu của toán hạng ngay tại phép chia.

### Hệ số đổi và độ chính xác

Công thức coi 1.609 là số kilômét trên một dặm. Vì hệ số này có ba chữ số thập phân, kết quả chỉ phản ánh phép đổi theo hệ số đã chọn, ngoài các giới hạn biểu diễn số thực. Không nên suy ra quãng đường chính xác đến từng phần rất nhỏ chỉ vì màn hình in nhiều chữ số.

> [!NOTE] In số và lưu số
> Định dạng đầu ra quyết định cách con số được trình bày. Nó không thay đổi công thức đã tính, và việc in thêm chữ số không tạo thêm độ chính xác đo lường.

## 7. Ví dụ minh họa

Giả sử một người chạy có quãng đường như ví dụ: 26 dặm và 385 yard. Ta tính tay theo đúng thứ tự:

1. Đổi yard thành dặm: $385 / 1760 \approx 0.21875$ dặm.
2. Cộng phần dặm: $26 + 0.21875 = 26.21875$ dặm.
3. Đổi sang kilômét: $26.21875 \times 1.609 = 42.16596875$ kilômét.

Đây là kết quả tính tay theo hệ số trong công thức, không phải khẳng định về độ chính xác đo lường. Trong mã, `yards / 1760.0` giữ phần lẻ cần thiết để bước cộng có ý nghĩa. Nếu dùng `yards / 1760`, phần chia nguyên cho 0 vì 385 nhỏ hơn 1760; tổng trong ngoặc khi ấy mất phần quãng đường từ yard.

## 8. Thực hành

Viết chương trình C++ nhận hai giá trị cố định `miles = 26` và `yards = 385`, tính kilômét theo công thức trong bài, rồi in kết quả kèm đơn vị. Sau đó tự tạo một biến trung gian lưu phần yard đổi sang dặm và kiểm tra biểu thức.

- [ ] Khai báo hai giá trị đầu vào kiểu nguyên.
- [ ] Dùng phép chia có phần thập phân khi đổi yard sang dặm.
- [ ] Lưu tổng quãng đường theo kiểu số thực.
- [ ] In kết quả với thông báo đơn vị rõ ràng.
- [ ] Giải thích điều gì đổi nếu mẫu số là `1760` thay vì `1760.0`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>

int main() {
    int miles = 26;
    int yards = 385;
    double extraMiles = yards / 1760.0;
    double kilometers = 1.609 * (miles + extraMiles);

    std::cout << "A marathon is " << kilometers << " kilometers.\n";
}
```

Biến `extraMiles` nhận kết quả phép chia số thực vì mẫu số là `1760.0`. Nếu mẫu số là `1760`, phép chia hai số nguyên bỏ phần lẻ trước khi gán vào `double`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểu biến đích với kiểu phép toán** — `double result = 385 / 1760;` vẫn thực hiện phép chia nguyên; hãy làm cho một toán hạng của phép chia là số thực.
- **Nhầm yard với dặm** — không thể cộng trực tiếp 385 yard vào 26 dặm; đổi yard sang dặm trước.
- **Nhầm độ dài hiển thị với độ chính xác** — nhiều chữ số được in không làm hệ số đổi hay phép đo ban đầu chính xác hơn.
- **Nhầm dấu ngoặc là trang trí** — bỏ ngoặc có thể đổi thứ tự tính; đặt ngoặc để biểu đạt rõ tổng dặm trước khi nhân hệ số.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần đổi yard sang dặm trước khi cộng với số dặm?
2. Điều gì quyết định phép chia là phép chia nguyên hay phép chia có phần thập phân?
3. Vì sao gán vào `double` không khôi phục phần lẻ đã mất?
4. Hệ số đổi gần đúng và biểu diễn số thực giới hạn điều gì về kết quả?

## 11. Câu hỏi ôn tập

### Câu 1

Trong biểu thức `1.609 * (miles + yards / 1760.0)`, vì sao mẫu số có `.0`?

A. Để phép chia có thể giữ phần lẻ.  
B. Để biến `yards` tự đổi tên thành `miles`.  
C. Để phép nhân bên ngoài bị bỏ qua.  
D. Để kết quả luôn là số nguyên.  

**Đáp án:** A. **Giải thích:** `1760.0` là toán hạng số thực nên phép chia có thể giữ phần lẻ; nó không đổi tên biến, bỏ phép nhân hay ép kết quả thành số nguyên.

### Câu 2

Biểu thức `385 / 1760` có hai toán hạng nguyên. Điều gì xảy ra trong C++?

A. Kết quả luôn là `double` vì phép chia thường tạo số thập phân.  
B. Phần lẻ bị bỏ trong phép chia nguyên.  
C. Mẫu số tự đổi thành `1760.0`.  
D. Chương trình luôn báo lỗi biên dịch.  

**Đáp án:** B. **Giải thích:** Hai toán hạng nguyên dẫn đến phép chia nguyên; C++ không tự thêm `.0`, và biểu thức hợp lệ.

### Câu 3

Vì sao công thức cộng `miles` với `yards / 1760.0`?

A. Để đổi cả hai số hạng sang yard.  
B. Để đổi tổng dặm trực tiếp sang mét.  
C. Để hai số hạng đều biểu diễn dặm trước khi cộng.  
D. Để loại bỏ hệ số đổi kilômét.  

**Đáp án:** C. **Giải thích:** Phép chia đổi yard thành dặm, nên có thể cộng với `miles`; công thức không đổi sang yard hay mét.

### Câu 4

Chọn tất cả nhận định đúng về biểu thức `double x = 385 / 1760;` (chọn nhiều).

A. Phép chia ở vế phải xảy ra trước khi gán.  
B. Kiểu `double` của `x` tự làm phép chia nguyên giữ lại phần lẻ.  
C. Có thể viết `385 / 1760.0` để phép chia có phần lẻ.  
D. Có thể chuyển một toán hạng sang `double` trước phép chia.  

**Đáp án:** A, C, D. **Giải thích:** Phép chia được tính trước khi gán; thêm toán hạng số thực hoặc chuyển kiểu một toán hạng sẽ làm phép chia thành phép chia số thực. Kiểu của biến nhận không đổi phép toán đã thực hiện.

### Câu 5

Đúng hay sai: In thêm chữ số thập phân làm hệ số 1.609 chính xác hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng in chỉ thay đổi cách trình bày; nó không bổ sung độ chính xác cho hệ số đã dùng.

### Câu 6

Trong bài toán quãng đường, điều gì cần được kiểm tra trước khi cộng các đại lượng?

A. Tên biến có viết hoa hay không.  
B. Số chữ số sẽ in ra màn hình.  
C. Trình biên dịch có dùng giao diện đồ họa.  
D. Các đại lượng có cùng đơn vị hay không.  

**Đáp án:** D. **Giải thích:** Chỉ nên cộng các đại lượng cùng đơn vị; số chữ số hiển thị và giao diện trình biên dịch không sửa được sai lệch đơn vị.

### Câu 7

Giải thích ngắn vì sao kết quả tính kilômét có thể không phải giá trị chính xác tuyệt đối, dù chương trình dùng `double`.

**Đáp án:** `double` biểu diễn nhiều giá trị thực theo dạng gần đúng, và hệ số 1.609 trong công thức cũng là hệ số đổi gần đúng. Vì vậy, kết quả phản ánh phép tính với các giá trị đã chọn chứ không bảo đảm chính xác tuyệt đối.

## 12. Tóm tắt kiến thức

- Đổi yard sang dặm trước khi cộng với số dặm; sau đó nhân tổng dặm với hệ số kilômét trên dặm.
- Hai toán hạng nguyên tạo phép chia nguyên; dùng toán hạng số thực hoặc chuyển kiểu để giữ phần lẻ.
- Kiểu của biến nhận không thể khôi phục thông tin đã mất trong phép tính trước đó.
- Số dấu phẩy động và hệ số đổi gần đúng đều giới hạn ý nghĩa của các chữ số kết quả.
- Kiểm tra đơn vị, kiểu toán hạng và dấu ngoặc giúp biểu thức vừa đúng ý nghĩa vừa dễ đọc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành.
- C++ Core Guidelines
- C++ language arithmetic conversions

## 14. Bài học tiếp theo

Đọc [Kiểu dữ liệu, biến và hằng trong C++](./03-kieu-du-lieu-bien-va-hang-trong-c.md) để hiểu có hệ thống hơn cách lựa chọn và sử dụng kiểu cho dữ liệu trong chương trình.
