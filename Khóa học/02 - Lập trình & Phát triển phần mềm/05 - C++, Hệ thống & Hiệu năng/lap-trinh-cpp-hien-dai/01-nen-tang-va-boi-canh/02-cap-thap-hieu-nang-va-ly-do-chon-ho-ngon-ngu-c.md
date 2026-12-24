---
id: "cpp--02"
title: "Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C"
description: "Giải thích được C và C++ gần phần cứng ra sao, liên hệ điều đó với hiệu năng, quản lý bộ nhớ và lựa chọn công cụ phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "hieu-nang", "he-thong"]
objectives:
  - "Giải thích được vì sao C được dùng trong hệ điều hành và phần mềm hệ thống."
  - "Mô tả được mối liên hệ giữa cấp thấp, bộ nhớ, con trỏ và cấu trúc dữ liệu."
  - "So sánh được lợi ích và giới hạn của việc làm việc gần phần cứng."
  - "Vận dụng được các tiêu chí cơ bản để chọn C hoặc C++ cho một bài toán."
prerequisites:
  - "Lập trình, thuật toán và cách máy tính thực thi chương trình"
assessment: true
---

# Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C

> [!SUMMARY] Tóm tắt nhanh
> C được dùng nhiều trong hệ điều hành và phần mềm hệ thống vì cho phép kiểm soát tài nguyên và tạo chương trình hiệu suất cao. Học C++ hiện đại kế thừa góc nhìn cấp thấp đó, đồng thời cung cấp trừu tượng và công cụ giúp quản lý độ phức tạp an toàn hơn.

## 1. Tổng quan

Máy tính thực thi lệnh trên dữ liệu, còn phần mềm hệ thống phải phối hợp trực tiếp với bộ nhớ, thiết bị và các dịch vụ nền tảng. Vì thế, ngôn ngữ dùng cho loại phần mềm này cần thể hiện rõ cách dữ liệu được biểu diễn và cách tài nguyên được sử dụng. C thường được chọn trong bối cảnh đó nhờ khả năng kiểm soát thấp tầng và hiệu năng tốt. Bài này giải thích lý do ấy, rồi nối sang cách C++ hiện đại giữ quyền kiểm soát nhưng vẫn giúp viết chương trình dễ bảo trì.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao C được dùng trong hệ điều hành và phần mềm hệ thống.
- [ ] Mô tả được mối liên hệ giữa cấp thấp, bộ nhớ, con trỏ và cấu trúc dữ liệu.
- [ ] So sánh được lợi ích và giới hạn của việc làm việc gần phần cứng.
- [ ] Vận dụng được các tiêu chí cơ bản để chọn C hoặc C++ cho một bài toán.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Lập trình, thuật toán và cách máy tính thực thi chương trình](./01-lap-trinh-thuat-toan-va-cach-may-tinh-thuc-thi.md). Cần nhớ rằng chương trình biến dữ liệu đầu vào thành thao tác và kết quả; trình biên dịch chuyển mã nguồn thành dạng máy có thể thực thi. Cấp thấp nghĩa là lập trình viên có thể kiểm soát nhiều chi tiết hơn về biểu diễn dữ liệu và tài nguyên, chứ không phải mã nguồn nhất thiết khó đọc.

## 4. Thử đoán trước

1. Vì sao phần mềm hệ thống thường cần kiểm soát bộ nhớ và cách dữ liệu được lưu?
2. Nếu một ngôn ngữ gần phần cứng hơn, điều đó có tự động làm mọi chương trình nhanh hơn không?
3. Khi nào việc kiểm soát thấp tầng có thể làm chương trình khó bảo trì?

## 5. Kiến thức cốt lõi

### 5.1. C trong phần mềm hệ thống

C được sử dụng rộng rãi để phát triển hệ điều hành và phần mềm hệ thống. Những chương trình này thường cần tương tác với bộ nhớ, thiết bị, giao thức hoặc giao diện mà hệ điều hành cung cấp. C cho phép diễn đạt các thao tác ấy mà vẫn tạo mã máy hiệu quả trên nhiều nền tảng.

**Phần mềm hệ thống** là nhóm chương trình hỗ trợ vận hành máy tính và cung cấp dịch vụ cho ứng dụng khác. Hệ điều hành là ví dụ điển hình. C không phải lựa chọn duy nhất, nhưng lịch sử sử dụng rộng rãi khiến họ công cụ và mã nguồn hệ thống quanh C rất phong phú.

### 5.2. Cấp thấp là gì?

**Lập trình cấp thấp** là cách làm việc để lộ rõ hơn những chi tiết gần với máy: cách dữ liệu nằm trong bộ nhớ, địa chỉ của dữ liệu và cách thao tác ảnh hưởng đến tài nguyên. Nó không có nghĩa người lập trình phải viết trực tiếp mã nhị phân. C vẫn có biến, hàm và cấu trúc điều khiển; điểm khác là nhiều quyết định về biểu diễn và vòng đời tài nguyên nằm gần tay người viết hơn.

**Con trỏ** là giá trị biểu diễn địa chỉ của một đối tượng trong bộ nhớ. **Cấu trúc dữ liệu** là cách tổ chức dữ liệu để lưu trữ và truy cập. Hai ý này liên hệ chặt: hiểu cấu trúc dữ liệu giúp giải thích vì sao thao tác truy cập có chi phí và giới hạn cụ thể. Trong C++, con trỏ vẫn tồn tại, nhưng thường nên ưu tiên kiểu thư viện và cách quản lý quyền sở hữu rõ ràng khi chúng đáp ứng được nhu cầu.

### 5.3. Gần phần cứng và hiệu năng

C gần phần cứng ở chỗ mã nguồn có thể mô tả khá trực tiếp cách đọc, ghi và tổ chức dữ liệu. Điều đó giúp lập trình viên có cái nhìn sâu sắc hơn về cách máy tính xử lý và thực hiện lệnh, đồng thời có cơ hội tối ưu hóa mã nguồn dựa trên hiểu biết về bộ nhớ và thao tác.

**Hiệu năng** thường nói đến lượng công việc hoàn thành hoặc tài nguyên cần dùng như thời gian, bộ nhớ và năng lượng. Gần phần cứng tạo khả năng kiểm soát, nhưng không đảm bảo mã nhanh. Thuật toán, dữ liệu, trình biên dịch, cấu hình build và phần cứng đều ảnh hưởng. Tối ưu cần dựa trên đo đạc của chương trình thật; đoán theo vẻ ngoài của mã có thể dẫn đến lựa chọn sai.

### 5.4. C và C++ hiện đại

C và C++ có quan hệ gần gũi nhưng là hai ngôn ngữ khác nhau. C++ hỗ trợ nhiều kiểu trừu tượng hơn như lớp, template, thư viện chuẩn và quản lý tài nguyên theo phạm vi. Các công cụ này có thể tạo mã hiệu quả mà không buộc lập trình viên tự xử lý từng chi tiết ở mọi nơi. C++ vẫn cho phép thao tác cấp thấp khi bài toán đòi hỏi.

| Khía cạnh | C | C++ hiện đại |
|---|---|---|
| Kiểm soát thấp tầng | Trực tiếp, thường dùng con trỏ và thao tác bộ nhớ rõ rệt | Có thể kiểm soát trực tiếp, đồng thời có trừu tượng bậc cao |
| Tổ chức chương trình | Hàm và kiểu dữ liệu | Hàm, lớp, template và thư viện chuẩn |
| Quản lý tài nguyên | Thường do lập trình viên quy ước và giải phóng rõ ràng | Có RAII, container và kiểu sở hữu để giảm thao tác thủ công |
| Hợp với | Hệ thống, môi trường C hoặc giao diện C | Hệ thống và ứng dụng cần hiệu năng cùng mô hình phong phú |

Không nên chọn ngôn ngữ chỉ vì nhãn “nhanh”. Hãy xem yêu cầu nền tảng, thư viện sẵn có, khả năng bảo trì, giới hạn tài nguyên và kỹ năng của nhóm. Các chủ đề con trỏ, RAII, STL, lớp, template và build sẽ được học ở các module sau.

## 6. Giải thích chi tiết

Vì sao kiểm soát bộ nhớ lại quan trọng? Bộ nhớ là nơi chương trình giữ dữ liệu đang xử lý. Nếu thiết kế cấu trúc dữ liệu không phù hợp, chương trình có thể tốn chỗ, truy cập dữ liệu kém hiệu quả hoặc gặp lỗi do dùng dữ liệu không còn hợp lệ. Cấp thấp giúp nhìn thấy những quan hệ này rõ hơn. Chẳng hạn, một mảng chứa các phần tử liên tiếp cho phép suy nghĩ về vị trí và thứ tự phần tử; con trỏ có thể biểu diễn vị trí truy cập.

Tuy vậy, quyền kiểm soát đi kèm trách nhiệm. Một địa chỉ sai hoặc vòng đời đối tượng bị quản lý nhầm có thể gây lỗi khó tìm. C++ hiện đại khuyến khích đóng gói các quy tắc đó trong kiểu dữ liệu: container quản lý vùng nhớ cho dãy phần tử, còn RAII gắn việc giữ và trả tài nguyên với vòng đời đối tượng. Nhờ vậy, vẫn có thể tạo chương trình hiệu năng cao mà không viết thao tác cấp thấp ở mọi dòng.

> [!TIP] Mẹo
> Khi xem một đoạn mã, hãy hỏi dữ liệu nằm ở đâu, ai sở hữu nó và được dùng trong bao lâu. Ba câu hỏi này thường làm rõ cả hiệu năng lẫn rủi ro quản lý bộ nhớ.

Một chương trình gần máy cũng không nhất thiết là lựa chọn tốt nhất cho mọi bài toán. Nếu mục tiêu là xử lý nghiệp vụ thông thường, trừu tượng bậc cao có thể giúp biểu đạt ý định rõ hơn. Nếu cần làm việc với thiết bị, giới hạn bộ nhớ hoặc giao diện hệ thống, kiến thức cấp thấp trở nên hữu ích hơn. C++ cho phép kết hợp hai mức: giữ chi tiết thấp tầng ở nơi cần thiết và dùng thư viện chuẩn ở phần còn lại.

> [!WARNING] Cảnh báo
> “Gần phần cứng” không đồng nghĩa với “tự động tối ưu”. Mã tùy biến có thể khó đúng và khó bảo trì hơn thư viện chuẩn; chỉ thay thế một giải pháp rõ ràng khi có yêu cầu và bằng chứng đo đạc phù hợp.

## 7. Ví dụ minh họa

Giả sử một chương trình cần lưu số đo nhiệt độ của nhiều cảm biến rồi tính trung bình. Ta có thể xét từng bước:

1. **Xác định dữ liệu:** mỗi số đo là một giá trị số; cần giữ nhiều giá trị để xử lý. Đây là cấu trúc dữ liệu, không chỉ là lựa chọn cú pháp.
2. **Xác định tài nguyên:** dãy số chiếm bộ nhớ. Với C++, `std::vector<double>` quản lý vùng nhớ cho dãy có kích thước thay đổi.
3. **Tính kết quả:** cộng các phần tử rồi chia cho số lượng. Nếu tổng là 18 và có 3 số đo, tính tay trung bình là $18 / 3 = 6$.
4. **Xem hiệu năng:** với bài toán thực tế, cần biết số lượng dữ liệu và cách chương trình được dùng. Không suy ra tốc độ chỉ từ việc dùng con trỏ hay từ số dòng mã.
5. **Chọn mức kiểm soát:** nếu giao diện thiết bị đòi hỏi vùng đệm có bố trí cụ thể, chi tiết bộ nhớ có thể quan trọng. Còn trong phần tính trung bình, container chuẩn giúp mã dễ đọc và quản lý tài nguyên tự động.

Ví dụ mã sau minh họa phần tính toán, không phải benchmark:

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<double> readings{4.0, 6.0, 8.0};
    double total = 0.0;
    for (double value : readings) {
        total += value;
    }
    const double average = total / readings.size();
    std::cout << average << '\n';
}
```

`std::vector` là container của C++, không phải tính năng của C. Vòng lặp làm rõ việc duyệt từng giá trị; đối tượng `readings` quản lý vùng nhớ của nó. Mã này chọn trừu tượng thuận tiện vì chưa có yêu cầu phải điều khiển bộ nhớ thủ công.

## 8. Thực hành

**Đề bài:** Giả sử bạn xây dựng chương trình đọc một danh sách số đo và báo cáo trung bình. Viết 4–6 câu giải thích khi nào bạn sẽ dùng container chuẩn của C++, khi nào có thể cần xem xét kiểm soát bộ nhớ thấp tầng, và vì sao không thể kết luận tốc độ chỉ từ ngôn ngữ.

- [ ] Nêu được vai trò của cấu trúc dữ liệu.
- [ ] Nhắc đến bộ nhớ hoặc con trỏ đúng ngữ cảnh.
- [ ] Phân biệt khả năng kiểm soát với đảm bảo hiệu năng.
- [ ] Nêu một tiêu chí lựa chọn ngoài tốc độ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một danh sách số đo có thể được lưu bằng `std::vector` vì container quản lý vùng nhớ và hỗ trợ duyệt phần tử thuận tiện. Nếu chương trình phải đáp ứng giao diện thiết bị hoặc giới hạn tài nguyên cụ thể, cần xem xét cách dữ liệu được bố trí và truy cập. Con trỏ giúp biểu diễn địa chỉ nhưng cũng tăng trách nhiệm bảo đảm địa chỉ và vòng đời hợp lệ. Việc kiểm soát thấp tầng tạo cơ hội tối ưu, không tự bảo đảm chương trình nhanh hơn. Cần cân nhắc khả năng bảo trì, yêu cầu nền tảng và đo đạc trên dữ liệu phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cấp thấp với mã máy** — C cho phép kiểm soát chi tiết nhưng vẫn là ngôn ngữ bậc cao hơn mã máy; trình biên dịch vẫn chuyển đổi chương trình.
- **Nhầm gần phần cứng với luôn nhanh** — đây là khả năng kiểm soát, còn tốc độ phụ thuộc thuật toán, dữ liệu, trình biên dịch và máy chạy.
- **Nhầm con trỏ với cấu trúc dữ liệu** — con trỏ biểu diễn địa chỉ; cấu trúc dữ liệu tổ chức các giá trị, và có thể dùng con trỏ để liên kết chúng.
- **Nhầm C với C++** — chúng có quan hệ gần nhưng khác nhau; `std::vector`, lớp và template thuộc C++.

## 10. Giải thích bằng lời của bạn

1. Vì sao C phù hợp với nhiều phần mềm hệ thống?
2. “Gần phần cứng” giúp hiểu điều gì về cách máy xử lý lệnh?
3. Con trỏ, bộ nhớ và cấu trúc dữ liệu liên quan với nhau thế nào?
4. Nêu một tình huống nên ưu tiên trừu tượng của C++ và một tình huống cần kiểm soát thấp tầng.

## 11. Câu hỏi ôn tập

### Câu 1

Lý do nào giải thích phù hợp nhất việc C được sử dụng rộng rãi trong hệ điều hành và phần mềm hệ thống?

A. C buộc chương trình chạy trên một loại bộ xử lý duy nhất  
B. C cho phép kiểm soát tài nguyên và tạo mã hiệu quả  
C. C tự động loại bỏ mọi lỗi liên quan đến bộ nhớ  
D. C không cần trình biên dịch để tạo chương trình  

**Đáp án:** B. **Giải thích:** C cho phép làm việc gần với tài nguyên hệ thống và có thể tạo ứng dụng hiệu suất cao. Các lựa chọn khác nhầm về nền tảng, an toàn bộ nhớ hoặc biên dịch.

### Câu 2

Con trỏ trong lập trình C/C++ được hiểu chính xác nhất là gì?

A. Một thuật toán sắp xếp dữ liệu  
B. Một vùng nhớ tự động không có địa chỉ  
C. Một giá trị biểu diễn địa chỉ của đối tượng trong bộ nhớ  
D. Một kiểu cấu trúc dữ liệu luôn lưu phần tử liên tiếp  

**Đáp án:** C. **Giải thích:** Con trỏ biểu diễn địa chỉ. Nó không tự định nghĩa thuật toán hay bảo đảm cách các phần tử được tổ chức.

### Câu 3

Điều nào mô tả đúng nhất quan hệ giữa khả năng kiểm soát thấp tầng và hiệu năng?

A. Kiểm soát thấp tầng tạo cơ hội tối ưu nhưng không tự bảo đảm tốc độ  
B. Dùng con trỏ khiến mọi thuật toán chạy nhanh hơn  
C. Mã càng gần phần cứng thì càng không cần kiểm thử  
D. Hiệu năng chỉ phụ thuộc vào ngôn ngữ lập trình  

**Đáp án:** A. **Giải thích:** Kiểm soát giúp điều chỉnh cách dùng tài nguyên, còn hiệu năng còn phụ thuộc thuật toán, dữ liệu, trình biên dịch và phần cứng.

### Câu 4

Chọn các nhận định đúng về C++ hiện đại. (chọn nhiều)

A. C++ không cho phép thao tác cấp thấp  
B. `std::vector` là container của C++ và quản lý vùng nhớ cho dãy  
C. C và C++ là cùng một ngôn ngữ với tên gọi khác nhau  
D. C++ có thể kết hợp kiểm soát thấp tầng với trừu tượng bậc cao  

**Đáp án:** B, D. **Giải thích:** C++ có container chuẩn và cũng cho phép kiểm soát thấp tầng khi cần. C và C++ có quan hệ gần nhưng là ngôn ngữ khác nhau.

### Câu 5

Đúng hay sai: Dùng C hoặc C++ gần phần cứng hơn đồng nghĩa mọi chương trình viết bằng ngôn ngữ đó sẽ nhanh hơn mọi chương trình ở mức trừu tượng cao.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả năng kiểm soát không bảo đảm tốc độ; cần xét thuật toán, dữ liệu, trình biên dịch và phần cứng.

### Câu 6

Nêu hai lý do học các chi tiết cấp thấp khi lập trình C++ và một giới hạn của cách tiếp cận này.

**Đáp án:** Học chi tiết cấp thấp giúp hiểu quản lý bộ nhớ, con trỏ, cấu trúc dữ liệu và cách máy thực hiện lệnh. Kiến thức đó hỗ trợ kiểm soát tài nguyên và tối ưu mã khi cần. Giới hạn là trách nhiệm tăng lên, nên lỗi vòng đời hoặc địa chỉ có thể làm chương trình khó bảo trì và khó sửa.

## 12. Tóm tắt kiến thức

- C được dùng rộng rãi trong phát triển hệ điều hành và phần mềm hệ thống.
- Cấp thấp giúp tiếp cận bộ nhớ, con trỏ và cấu trúc dữ liệu gần hơn.
- C gần phần cứng, qua đó giúp hiểu cách máy xử lý lệnh và mở ra cơ hội tối ưu mã.
- Khả năng kiểm soát không tự động đồng nghĩa với hiệu năng cao; cần xem toàn bộ bài toán.
- C++ hiện đại kết hợp kiểm soát với lớp, template, STL và RAII để tổ chức chương trình hiệu quả hơn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Lập trình C++ hiện đại từ nền tảng đến thực hành*.
- C++ Core Guidelines.
- C++ Standard Library: Containers.

## 14. Bài học tiếp theo

Đọc [Dennis Ritchie, Unix và ảnh hưởng lịch sử của C](./03-dennis-ritchie-unix-va-anh-huong-lich-su-cua-c.md) để hiểu bối cảnh lịch sử đã góp phần đưa C vào phần mềm hệ thống.
