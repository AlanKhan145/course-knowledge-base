---
id: "cpp--24"
title: "STL: container, iterator và thuật toán"
description: "Chọn container phù hợp, duyệt dữ liệu bằng iterator và kết hợp thuật toán chuẩn cùng lambda để xử lý tập dữ liệu an toàn, rõ ràng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "stl", "container"]
objectives:
  - "Giải thích vai trò của container, iterator và thuật toán chuẩn trong STL."
  - "So sánh vector, array, map, unordered_map và set theo nhu cầu sử dụng."
  - "Vận dụng range-based for, std::sort, std::find_if và lambda để xử lý dữ liệu."
  - "Nhận diện độ phức tạp cơ bản và các tình huống iterator bị invalidation."
prerequisites:
  - "RAII và quản lý tài nguyên tự động"
assessment: true
---

# STL: container, iterator và thuật toán

> [!SUMMARY] Tóm tắt nhanh
> STL cung cấp cấu trúc lưu trữ, cách duyệt và thuật toán có thể ghép lại để xử lý dữ liệu mà không phải tự viết mọi thao tác từ đầu. Chọn đúng container và hiểu iterator giúp chương trình dễ đọc, hiệu quả và tránh lỗi khi dữ liệu thay đổi.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi chương trình cần lưu danh sách điểm, tra cứu mã hàng hoặc loại bỏ phần tử trùng, ta cần nhiều hơn một biến đơn lẻ. Thư viện chuẩn C++ (STL, Standard Template Library) cung cấp các container để tổ chức dữ liệu, iterator để chỉ vị trí trong container và thuật toán chuẩn để xử lý dãy phần tử. Bài này nằm sau nội dung về RAII: container chuẩn thường tự quản lý bộ nhớ của dữ liệu bên trong, nên người viết tập trung vào cấu trúc và thao tác. Bài tiếp theo về template sẽ giải thích sâu hơn cơ chế tổng quát hóa đứng sau nhiều thành phần STL.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của container, iterator và thuật toán chuẩn trong STL.
- [ ] So sánh vector, array, map, unordered_map và set theo nhu cầu sử dụng.
- [ ] Vận dụng range-based for, std::sort, std::find_if và lambda để xử lý dữ liệu.
- [ ] Nhận diện độ phức tạp cơ bản và các tình huống iterator bị invalidation.

## 3. Kiến thức cần chuẩn bị

Đọc [RAII và quản lý tài nguyên tự động](./01-raii-va-quan-ly-tai-nguyen-tu-dong.md) trước để nhớ rằng tài nguyên nên có chủ sở hữu rõ ràng và vòng đời tự động. Hai ý cần nhớ: kiểu dữ liệu xác định những thao tác hợp lệ; tham chiếu cho phép dùng một đối tượng mà không tạo bản sao. Với container, hãy phân biệt số phần tử hiện có với sức chứa cấp phát, dù không phải container nào cũng có khái niệm capacity.

## 4. Thử đoán trước

1. Nếu cần giữ thứ tự nhập và truy cập phần tử theo chỉ số, bạn sẽ chọn cấu trúc nào?
2. Nếu tra cứu theo khóa và cần kết quả có thứ tự, điều gì quan trọng hơn: thứ tự hay tốc độ trung bình?
3. Vì sao một iterator đang trỏ vào vector có thể không còn dùng được sau khi thêm phần tử?

## 5. Kiến thức cốt lõi

### 5.1. Container lưu trữ dữ liệu

**Container** (vùng chứa) là đối tượng quản lý một tập phần tử cùng kiểu. `std::vector` là dãy có kích thước thay đổi, phù hợp khi thường xuyên thêm cuối và cần truy cập theo chỉ số. `std::array` có số phần tử cố định được xác định lúc biên dịch, hữu ích khi kích thước không đổi. `std::map` lưu cặp khóa-giá trị theo thứ tự khóa; `std::unordered_map` lưu cặp khóa-giá trị để tra cứu theo khóa, không đảm bảo thứ tự duyệt. `std::set` lưu các giá trị duy nhất theo thứ tự.

| Container | Dữ liệu và đặc tính | Khi thường phù hợp |
|---|---|---|
| `std::vector<T>` | Dãy liên tiếp, kích thước thay đổi, có chỉ số | Danh sách cần duyệt, truy cập theo vị trí, thêm cuối |
| `std::array<T, N>` | Dãy liên tiếp, đúng N phần tử | Kích thước cố định, muốn giao diện container chuẩn |
| `std::map<K, V>` | Khóa duy nhất, duyệt theo thứ tự khóa | Tra cứu theo khóa và cần thứ tự ổn định |
| `std::unordered_map<K, V>` | Khóa duy nhất, không có thứ tự duyệt | Tra cứu theo khóa, không cần sắp thứ tự |
| `std::set<T>` | Giá trị duy nhất, có thứ tự | Kiểm tra thành viên hoặc loại trùng có thứ tự |

### 5.2. Iterator và cách duyệt

**Iterator** (bộ lặp) là đối tượng đại diện cho vị trí trong một dãy do container cung cấp. `begin()` chỉ phần tử đầu; `end()` là vị trí canh sau phần tử cuối, không được đọc như một phần tử. Hai iterator đầu-cuối tạo thành một khoảng nửa mở `[begin, end)`. **Range-based for** (vòng lặp theo phạm vi) giúp duyệt từng phần tử mà không phải viết iterator trực tiếp.

```cpp
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> scores{7, 9, 8};
    for (const int score : scores) {
        std::cout << score << '\n';
    }
}
```

Dùng `const int& score` nếu phần tử lớn và muốn tránh sao chép; dùng `auto&` khi cần sửa phần tử. Với vòng lặp theo giá trị như trên, mỗi phần tử được sao chép vào biến vòng lặp.

### 5.3. Thuật toán chuẩn và lambda

**Thuật toán chuẩn** là hàm tổng quát hoạt động trên khoảng iterator. `std::sort` sắp xếp một dãy truy cập ngẫu nhiên như vector; `std::find_if` tìm phần tử đầu tiên thỏa điều kiện và trả iterator, hoặc `end()` nếu không có.

**Lambda** (hàm ẩn danh) là hàm nhỏ viết ngay tại nơi cần dùng. Ví dụ `[ ](int n) { return n >= 8; }` nhận một số và trả về điều kiện đúng/sai. Đặt lambda làm đối số thứ ba của `std::find_if` giúp biểu đạt tiêu chí tìm kiếm tại chỗ.

```cpp
#include <algorithm>
#include <vector>

auto first_high = std::find_if(scores.begin(), scores.end(),
    [](int score) { return score >= 8; });
```

Ở đoạn trên, `scores` phải là một vector đã khai báo. Lambda không thay thế thuật toán; nó mô tả điều kiện mà thuật toán sử dụng.

### 5.4. Độ phức tạp và invalidation

**Độ phức tạp** mô tả lượng công việc tăng thế nào theo số phần tử, thường biểu diễn bằng Big O. Truy cập theo chỉ số của vector là $O(1)$; tìm tuyến tính bằng `find_if` là $O(n)$; `sort` có độ phức tạp $O(n \log n)$. Với map và set thường dùng cây cân bằng, tìm kiếm, chèn, xóa có độ phức tạp $O(\log n)$. Với unordered_map, tra cứu trung bình là $O(1)$ nhưng trường hợp xấu có thể là $O(n)$; đây là mô tả độ phức tạp, không phải cam kết thời gian chạy.

**Invalidation** (mất hiệu lực) xảy ra khi iterator, con trỏ hoặc tham chiếu không còn hợp lệ sau thao tác trên container. `vector` có thể cấp phát lại vùng nhớ khi thêm phần tử; khi đó iterator và tham chiếu cũ có thể mất hiệu lực. Chèn hoặc xóa giữa vector cũng làm thay đổi vị trí các phần tử phía sau. `map` và `set` thường giữ iterator tới phần tử khác khi chèn; xóa làm iterator tới phần tử bị xóa mất hiệu lực. Với `unordered_map`, rehash có thể làm iterator mất hiệu lực. Quy tắc cụ thể phụ thuộc thao tác và container, nên tra tài liệu của thao tác đang dùng.

```mermaid
flowchart LR
    A["Container"] --> B["Cung cấp iterator"]
    B --> C["Thuật toán nhận khoảng"]
    C --> D["Kết quả: iterator hoặc dữ liệu"]
```

## 6. Giải thích chi tiết

Container nên được chọn theo thao tác thường gặp, không theo thói quen. Nếu tập dữ liệu là danh sách cần sắp xếp và duyệt nhiều lần, vector thường là lựa chọn tự nhiên. Nếu cần ánh xạ mã sang tên, map hoặc unordered_map thể hiện rõ quan hệ khóa-giá trị. Nếu cần tập giá trị không trùng, set phù hợp hơn việc tự kiểm tra trùng trong một vector.

`std::sort` làm thay đổi thứ tự các phần tử trong khoảng. Nó không sắp xếp map hay set tại chỗ vì hai cấu trúc đó duy trì trật tự theo quy tắc riêng. Với vector, mặc định sort theo thứ tự tăng của kiểu phần tử. Có thể truyền thêm lambda so sánh nếu cần quy tắc khác, nhưng hàm so sánh phải tạo thứ tự nhất quán.

> [!TIP] Chọn theo thao tác
> Hãy liệt kê thao tác chính trước: truy cập chỉ số, tìm theo khóa, giữ thứ tự hay loại trùng. Sau đó chọn container có đặc tính khớp nhất; tránh tối ưu một thao tác hiếm gặp mà làm mã khó hiểu.

> [!WARNING] Kiểm tra iterator
> Trước khi dùng iterator trả về từ `find_if`, so sánh nó với `end()`. Không dereference `end()` và không giữ iterator qua thao tác có thể làm nó mất hiệu lực.

Một lời gọi thuật toán thường nhận cặp iterator thay vì toàn bộ container. Cách thiết kế đó cho phép áp dụng cùng thuật toán lên nhiều dãy có iterator tương thích. Range-based for tiện cho duyệt tổng quát, còn iterator tường minh cần thiết khi muốn xóa phần tử trong lúc duyệt hoặc truyền khoảng cho thuật toán.

## 7. Ví dụ minh họa

Giả sử một cửa hàng lưu điểm đánh giá của các mặt hàng và muốn tìm điểm đầu tiên từ 8 trở lên, sau đó sắp điểm tăng dần. Ta dùng vector vì thứ tự có thể thay đổi và dữ liệu là một dãy.

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ratings{6, 9, 7, 8};
    auto found = std::find_if(ratings.begin(), ratings.end(),
        [](int value) { return value >= 8; });
    if (found != ratings.end()) {
        std::cout << "Tim thay: " << *found << '\n';
    }
    std::sort(ratings.begin(), ratings.end());
    for (const int value : ratings) {
        std::cout << value << ' ';
    }
}
```

Bước một, `ratings.begin()` và `ratings.end()` xác định toàn bộ khoảng cần tìm. Bước hai, lambda kiểm tra từng giá trị với điều kiện `value >= 8`; `find_if` dừng ở phần tử đầu tiên thỏa điều kiện. Bước ba, so sánh iterator với `end()` trước khi lấy giá trị bằng `*found`. Bước bốn, `sort` sắp xếp chính vector; vòng lặp theo phạm vi duyệt kết quả. Ta chọn thuật toán chuẩn vì tên hàm nói rõ thao tác và tránh tự viết vòng lặp tìm kiếm hoặc sắp xếp.

## 8. Thực hành

Tạo chương trình quản lý một vector số nguyên tượng trưng cho số lượng sản phẩm trong kho. Tìm số lượng đầu tiên nhỏ hơn 5, sắp xếp vector tăng dần và in các giá trị.

- [ ] Khai báo vector có ít nhất bốn giá trị do bạn tự chọn.
- [ ] Dùng `std::find_if` và lambda để tìm giá trị nhỏ hơn 5.
- [ ] Kiểm tra iterator kết quả với `end()` trước khi đọc.
- [ ] Dùng `std::sort` và range-based for để in dãy đã sắp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> stock{8, 3, 6, 2};
    auto found = std::find_if(stock.begin(), stock.end(),
        [](int count) { return count < 5; });
    if (found != stock.end()) {
        std::cout << "Gia tri dau tien duoi 5: " << *found << '\n';
    }
    std::sort(stock.begin(), stock.end());
    for (const int count : stock) {
        std::cout << count << ' ';
    }
}
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm `end()` với phần tử cuối** — `end()` là vị trí canh sau, nên không được đọc bằng `*end()`; phần tử cuối của dãy không rỗng nằm ngay trước iterator này.
- **Nhầm `std::map` với `std::unordered_map`** — map duyệt theo thứ tự khóa và có thao tác logarithmic; unordered_map không đảm bảo thứ tự duyệt và tra cứu trung bình hằng số.
- **Nhầm `std::sort` với sắp xếp mọi container** — `std::sort` cần iterator truy cập ngẫu nhiên, nên dùng được với vector, không dùng trực tiếp với map hoặc set.
- **Nhầm iterator còn hợp lệ sau khi container đổi** — thao tác thêm, xóa hoặc rehash có thể làm iterator mất hiệu lực; kiểm tra quy tắc của container và thao tác cụ thể.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích sự khác nhau giữa container, iterator và thuật toán bằng ví dụ một danh sách mặt hàng.
2. Khi nào bạn chọn `std::array`, khi nào chọn `std::vector`?
3. Vì sao `std::find_if` cần một điều kiện, và lambda cung cấp điều kiện đó như thế nào?
4. Hãy mô tả một thao tác có thể làm iterator của vector mất hiệu lực.

## 11. Câu hỏi ôn tập

### Câu 1

Một chương trình cần lưu dãy điểm có số phần tử thay đổi, truy cập theo chỉ số và thường thêm điểm vào cuối. Container nào phù hợp nhất?

A. `std::vector<int>`  
B. `std::set<int>`  
C. `std::map<int, int>`  
D. `std::array<int, 4>`  

**Đáp án:** A. **Giải thích:** vector hỗ trợ dãy thay đổi kích thước và truy cập theo chỉ số; set và map tổ chức dữ liệu theo khóa, còn array có kích thước cố định.

### Câu 2

Cần ánh xạ mã sản phẩm sang tên và duyệt kết quả theo thứ tự mã. Nên chọn cấu trúc nào?

A. `std::vector<std::string>`  
B. `std::unordered_map<int, std::string>`  
C. `std::map<int, std::string>`  
D. `std::array<std::string, 8>`  

**Đáp án:** C. **Giải thích:** map lưu cặp khóa-giá trị duy nhất và duy trì thứ tự khóa; unordered_map không bảo đảm thứ tự duyệt.

### Câu 3

Một lời gọi `std::find_if(first, last, predicate)` không tìm thấy phần tử thỏa predicate. Giá trị trả về là gì?

A. Iterator tới phần tử đầu tiên  
B. Iterator `last`  
C. Giá trị mặc định của phần tử  
D. Con trỏ null  

**Đáp án:** B. **Giải thích:** find_if trả iterator tới phần tử đầu tiên thỏa điều kiện hoặc iterator cuối `last` nếu không tìm thấy.

### Câu 4

Cần lưu các mã duy nhất, đồng thời muốn duyệt chúng theo thứ tự tăng dần. Chọn các nhận định phù hợp (chọn nhiều).

A. `std::set` tự duy trì thứ tự phần tử.  
B. `std::vector` tự loại mọi phần tử trùng khi thêm.  
C. `std::unordered_map` luôn duyệt theo thứ tự khóa.  
D. `std::set` không lưu các giá trị trùng nhau.  

**Đáp án:** A, D. **Giải thích:** set lưu giá trị duy nhất theo thứ tự; vector cho phép trùng, còn unordered_map không đảm bảo thứ tự duyệt.

### Câu 5

Đúng hay sai: Sau khi gọi `std::sort` trên khoảng iterator của vector, thứ tự các phần tử trong vector có thể thay đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** sort sắp xếp lại các phần tử trong khoảng đã chỉ định, nên thứ tự ban đầu có thể đổi.

### Câu 6

Đúng hay sai: `std::unordered_map` bảo đảm iterator luôn còn hiệu lực sau khi chèn, kể cả khi container rehash.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** rehash có thể làm iterator của unordered_map mất hiệu lực, nên không được mặc định giữ iterator qua thao tác đó.

### Câu 7

Giải thích ngắn gọn vai trò của iterator và thuật toán chuẩn khi tìm phần tử đầu tiên thỏa điều kiện trong vector.

**Đáp án:** Iterator xác định khoảng phần tử cần xét. `std::find_if` đi qua khoảng đó, dùng predicate để kiểm tra từng phần tử và trả iterator tới phần tử đầu tiên phù hợp, hoặc `end()` nếu không có.

## 12. Tóm tắt kiến thức

- Container giữ dữ liệu; vector và array là dãy, map và unordered_map ánh xạ khóa-giá trị, còn set lưu các giá trị duy nhất.
- Iterator đại diện vị trí; `begin()` và `end()` tạo khoảng nửa mở, trong đó `end()` không trỏ tới phần tử có thể đọc.
- Range-based for thuận tiện để duyệt; thuật toán chuẩn như `std::sort` và `std::find_if` dùng lại thao tác phổ biến.
- Lambda có thể cung cấp điều kiện hoặc quy tắc so sánh ngay tại nơi gọi thuật toán.
- Độ phức tạp mô tả xu hướng tăng công việc; invalidation nhắc rằng iterator có thể mất hiệu lực sau một số thay đổi container.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Standard Library: Containers
- C++ Standard Library: Algorithms
- Iterator invalidation rules

## 14. Bài học tiếp theo

Đọc [Template và generic programming](./03-template-va-generic-programming.md) để hiểu cách template giúp nhiều container và thuật toán hoạt động với các kiểu dữ liệu khác nhau.
