---
id: "cpp--19"
title: "Mảng, std::array và std::vector"
description: "Phân biệt mảng cố định với vùng chứa chuẩn, truy cập an toàn và chọn cách lưu dãy phần tử phù hợp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "array", "vector"]
objectives:
  - "Giải thích cách lưu và truy cập phần tử trong mảng, std::array và std::vector."
  - "So sánh kích thước cố định và kích thước động để chọn vùng chứa phù hợp."
  - "Vận dụng thêm, xóa và duyệt phần tử bằng giao diện của std::vector."
  - "Nhận diện truy cập sai biên và nguy cơ vô hiệu hóa iterator hoặc tham chiếu."
prerequisites:
  - "Hàm, tham số và thiết kế giao diện"
assessment: true
---

# Mảng, std::array và std::vector

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn lưu nhiều giá trị cùng kiểu và chọn giữa kích thước cố định với kích thước thay đổi. Chọn đúng vùng chứa giúp mã rõ ràng, dễ kiểm soát biên và tránh lỗi khi thêm hoặc xóa phần tử.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một biến thường chứa một giá trị, nhưng nhiều bài toán cần xử lý cả dãy: điểm số, nhiệt độ, tên mặt hàng hoặc kết quả đo. Mảng gom các giá trị cùng kiểu vào một vùng lưu trữ có thứ tự và cho phép truy cập bằng vị trí. Trong C++ hiện đại, `std::array` phù hợp khi số phần tử cố định, còn `std::vector` phù hợp khi số phần tử có thể thay đổi. Bài này nối việc thiết kế hàm với cách truyền và thao tác các dãy dữ liệu; bài tiếp theo sẽ mở rộng sang con trỏ, tham chiếu và quyền sở hữu.

## 2. Mục tiêu học tập

- [ ] Giải thích cách lưu và truy cập phần tử trong mảng, `std::array` và `std::vector`.
- [ ] So sánh kích thước cố định và kích thước động để chọn vùng chứa phù hợp.
- [ ] Vận dụng thêm, xóa và duyệt phần tử bằng giao diện của `std::vector`.
- [ ] Nhận diện truy cập sai biên và nguy cơ vô hiệu hóa iterator hoặc tham chiếu.

## 3. Kiến thức cần chuẩn bị

Đọc [Hàm, tham số và thiết kế giao diện](./02-ham-tham-so-va-thiet-ke-giao-dien.md) để ôn cách chia việc thành hàm và truyền dữ liệu vào hàm. Hai ý cần nhớ: chỉ số thường bắt đầu từ 0; kiểu phần tử của một dãy quyết định loại giá trị có thể lưu trong dãy đó.

## 4. Thử đoán trước

1. Một dãy có đúng 12 tháng nên dùng vùng chứa nào?
2. Nếu một vector có 5 phần tử, chỉ số cuối cùng hợp lệ là bao nhiêu?
3. Điều gì có thể xảy ra với tham chiếu đến phần tử khi vector được thêm phần tử?

## 5. Kiến thức cốt lõi

### 5.1. Dãy phần tử và chỉ số

**Array** (mảng) là cách lưu một dãy phần tử cùng kiểu theo thứ tự. Mỗi phần tử có một vị trí gọi là **index** (chỉ số). Trong C++, phần tử đầu tiên có chỉ số 0. Với dãy có `n` phần tử, chỉ số hợp lệ là từ 0 đến `n - 1`.

Mảng tích hợp kiểu C khai báo như `int scores[3]`. Kích thước là cố định; kiểu này không giữ sẵn thông tin kích thước theo cách thuận tiện như các container chuẩn. Dùng sai chỉ số có thể dẫn đến hành vi không xác định. Với mã C++ mới, ưu tiên `std::array` hoặc `std::vector` khi phù hợp.

### 5.2. `std::array` và `std::vector`

**Container** (vùng chứa) là kiểu quản lý một tập hợp phần tử qua giao diện thống nhất. `std::array<T, N>` lưu đúng N phần tử, còn `std::vector<T>` có thể tăng hoặc giảm số phần tử. Cả hai đều hỗ trợ truy cập theo chỉ số, `size()` và duyệt tuần tự.

| Đặc điểm | `std::array<T, N>` | `std::vector<T>` |
|---|---|---|
| Số phần tử | Cố định tại thời điểm biên dịch | Thay đổi khi chạy |
| Thêm hoặc xóa cuối | Không có thao tác đổi kích thước | Có `push_back`, `pop_back` |
| Kích thước | `size()` | `size()` |
| Khi phù hợp | Số lượng đã biết và không đổi | Số lượng phụ thuộc dữ liệu hoặc thao tác |

### 5.3. Truy cập và kiểm tra biên

Toán tử `[]` truy cập trực tiếp nhưng không kiểm tra chỉ số. `at()` kiểm tra biên và ném ngoại lệ `std::out_of_range` nếu chỉ số không hợp lệ. Kiểm tra biên bằng `at()` hữu ích khi đầu vào hoặc phép tính chỉ số có thể sai; `[]` phù hợp khi chương trình đã bảo đảm chỉ số hợp lệ.

### 5.4. Thêm, xóa và duyệt vector

`push_back(value)` thêm phần tử vào cuối. `pop_back()` xóa phần tử cuối, vì vậy chỉ gọi khi vector không rỗng. `clear()` xóa toàn bộ phần tử. `size()` cho biết số phần tử hiện có.

Có thể duyệt bằng chỉ số hoặc vòng lặp theo phần tử. Dạng `for (const auto& x : values)` tránh sao chép từng phần tử và không cho phép sửa phần tử qua `x`. Khi cần sửa, bỏ `const`; khi phần tử nhỏ và cần bản sao độc lập, dùng biến nhận theo giá trị.

### 5.5. Iterator và hiệu lực tham chiếu

**Iterator** (bộ lặp) đại diện một vị trí trong container và cho phép đi qua các phần tử. Thêm phần tử vào vector có thể khiến vùng lưu trữ được cấp phát lại; khi đó iterator, con trỏ và tham chiếu đến phần tử cũ có thể mất hiệu lực. Xóa phần tử cũng làm mất hiệu lực một số vị trí liên quan. Sau thao tác cấu trúc vector, đừng tiếp tục dùng iterator hoặc tham chiếu nếu quy tắc hiệu lực không bảo đảm chúng còn hợp lệ.

Sơ đồ chọn vùng chứa:

```mermaid
flowchart TD
    A["Cần lưu một dãy"] --> B["Số phần tử cố định?"]
    B -->|"Có"| C["Chọn std::array"]
    B -->|"Không"| D["Chọn std::vector"]
```

## 6. Giải thích chi tiết

### Kích thước cố định hay linh hoạt

Giả sử chương trình lưu 12 tháng trong năm. Số lượng này không đổi, nên `std::array<int, 12>` diễn đạt đúng ý định. Nếu chương trình đọc số lượng mặt hàng từ bàn phím, `std::vector<int>` cho phép lưu đúng số lượng thực tế mà không phải đoán giới hạn trước.

`std::vector` lưu các phần tử liền nhau trong bộ nhớ, nên truy cập chỉ số có độ phức tạp hằng số. Thêm vào cuối thường hiệu quả; tuy nhiên khi vùng chứa hết sức chứa, nó có thể cấp phát vùng mới và chuyển phần tử. Không nên giả định mọi lần thêm đều giữ nguyên địa chỉ phần tử.

> [!TIP] Kiểm tra chỉ số
> Khi chỉ số đến từ dữ liệu đầu vào, cân nhắc `at()` hoặc kiểm tra `index < values.size()` trước khi dùng `[]`.

### Thêm và xóa không đồng nghĩa với sửa giá trị

`values[2] = 9` thay đổi giá trị tại vị trí 2, không thay đổi số phần tử. `push_back(9)` làm số phần tử tăng một. `pop_back()` giảm số phần tử một và xóa phần tử cuối. Trước khi xóa cuối, kiểm tra `empty()` để tránh gọi trên vector rỗng.

> [!WARNING] Tham chiếu cũ
> Nếu cần giữ một tham chiếu đến phần tử, đừng thêm phần tử rồi mặc nhiên dùng lại tham chiếu đó. Hãy lấy lại tham chiếu sau thao tác, hoặc thiết kế luồng xử lý để không giữ tham chiếu qua lần thay đổi cấu trúc.

`std::array` và `std::vector` là các container thư viện chuẩn; việc chọn chúng thường giúp truyền kích thước, duyệt và truy vấn số lượng rõ hơn so với mảng tích hợp. Mảng tích hợp vẫn xuất hiện trong giao diện C và một số tình huống đặc thù, nhưng không phải lựa chọn mặc định cho dãy có kích thước động.

## 7. Ví dụ minh họa

Giả sử một chương trình nhập điểm của một nhóm chưa biết trước có bao nhiêu người. Ta dùng vector, thêm từng điểm, rồi tính tổng và trung bình. Mã sau giả định đầu vào hợp lệ và có ít nhất một điểm:

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<double> scores;
    int count{};
    std::cin >> count;

    for (int i = 0; i < count; ++i) {
        double score{};
        std::cin >> score;
        scores.push_back(score);
    }

    double total{};
    for (const double score : scores) {
        total += score;
    }

    if (!scores.empty()) {
        const double average = total / scores.size();
        std::cout << average << '\n';
    }
}
```

1. `scores` ban đầu rỗng vì chưa biết số điểm.
2. Vòng lặp đọc mỗi điểm rồi thêm vào cuối. `size()` phản ánh số điểm hiện có.
3. Vòng lặp theo phần tử cộng từng điểm, không cần tự quản lý chỉ số.
4. `empty()` bảo vệ phép chia. Nếu không có điểm, chương trình không tính trung bình.

## 8. Thực hành

Viết chương trình đọc số nguyên không âm `n`, sau đó đọc `n` số nguyên vào vector. In số lượng phần tử và tổng các giá trị. Bỏ qua tính tổng nếu vector rỗng.

- [ ] Khai báo và đọc dữ liệu vào `std::vector<int>`.
- [ ] Thêm từng số bằng `push_back`.
- [ ] Duyệt vector để tính tổng.
- [ ] Kiểm tra vector rỗng trước mọi phép tính phụ thuộc số phần tử.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <iostream>
#include <vector>

int main() {
    int n{};
    std::cin >> n;

    std::vector<int> values;
    for (int i = 0; i < n; ++i) {
        int value{};
        std::cin >> value;
        values.push_back(value);
    }

    int total{};
    for (const int value : values) {
        total += value;
    }

    std::cout << values.size() << '\n';
    if (!values.empty()) {
        std::cout << total << '\n';
    }
}
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm chỉ số cuối với số phần tử** — dãy có `n` phần tử có chỉ số cuối là `n - 1`, không phải `n`.
- **Nhầm gán phần tử với thêm phần tử** — `v[i] = x` sửa vị trí đã tồn tại; `push_back(x)` tăng kích thước.
- **Nhầm `[]` với `at()`** — `[]` không kiểm tra biên; `at()` báo lỗi bằng ngoại lệ khi chỉ số vượt phạm vi.
- **Nhầm tham chiếu còn hiệu lực sau khi thêm** — vector có thể cấp phát lại khi tăng kích thước, khiến tham chiếu cũ không còn dùng được.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả cách tính chỉ số hợp lệ của một dãy có `n` phần tử.
2. Khi nào bạn chọn `std::array`, khi nào chọn `std::vector`?
3. Hãy giải thích sự khác nhau giữa `[]` và `at()`.
4. Vì sao cần cẩn thận với iterator và tham chiếu sau khi thêm hoặc xóa phần tử vector?

## 11. Câu hỏi ôn tập

### Câu 1

Một dãy có 7 phần tử, chỉ số hợp lệ cuối cùng là gì?

A. 6  
B. 7  
C. 5  
D. 0  

**Đáp án:** A. **Giải thích:** Chỉ số bắt đầu từ 0 nên vị trí cuối là 7 - 1; 7 vượt phạm vi, 5 đứng trước vị trí cuối và 0 là vị trí đầu.

### Câu 2

Cần lưu đúng số ngày trong tuần, số phần tử không thay đổi. Lựa chọn nào phù hợp?

A. `std::vector<int>` vì luôn phải thay đổi kích thước  
B. `std::array<int, 7>` vì số phần tử cố định  
C. Mảng `int*` cấp phát thủ công trong mọi trường hợp  
D. Một biến `int` duy nhất  

**Đáp án:** B. **Giải thích:** `std::array<int, 7>` thể hiện kích thước cố định; vector vẫn dùng được nhưng không cần khả năng đổi kích thước, con trỏ làm quản lý phức tạp hơn và một biến không chứa cả dãy.

### Câu 3

Muốn truy cập phần tử vector và yêu cầu kiểm tra chỉ số lúc chạy, nên dùng gì?

A. `size()`  
B. `push_back()`  
C. `at()`  
D. `clear()`  

**Đáp án:** C. **Giải thích:** `at()` kiểm tra biên; `size()` chỉ trả số lượng, `push_back()` thêm phần tử và `clear()` xóa các phần tử.

### Câu 4

Phát biểu nào đúng về `values[2] = 9` và `values.push_back(9)`? (chọn nhiều)

A. Cả hai đều xóa phần tử cuối vector.  
B. Gán qua chỉ số thay đổi số lượng phần tử.  
C. `push_back` thêm phần tử vào cuối nếu thao tác hợp lệ.  
D. Gán qua chỉ số sửa phần tử đã tồn tại tại vị trí 2.  

**Đáp án:** C, D. **Giải thích:** `push_back` tăng số phần tử bằng cách thêm cuối; gán qua chỉ số chỉ sửa phần tử có sẵn. Hai thao tác không xóa phần tử và phép gán không tự tăng kích thước.

### Câu 5

Đúng hay sai: Với vector có `n` phần tử, `v[n]` luôn là phần tử cuối cùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phần tử cuối có chỉ số `n - 1`; `v[n]` nằm ngoài phạm vi.

### Câu 6

Điều gì có thể xảy ra với tham chiếu đến một phần tử vector sau khi thêm phần tử?

A. Tham chiếu luôn chuyển sang phần tử kế tiếp.  
B. Vector bắt buộc giữ nguyên địa chỉ của mọi phần tử.  
C. Tham chiếu tự trở thành bản sao độc lập.  
D. Cấp phát lại có thể làm tham chiếu cũ mất hiệu lực.  

**Đáp án:** D. **Giải thích:** Khi vector cần vùng nhớ mới, các phần tử được chuyển sang vùng đó và tham chiếu cũ có thể mất hiệu lực; tham chiếu không tự đổi vị trí hay thành bản sao.

### Câu 7

Nêu một khác biệt quan trọng giữa `std::array` và `std::vector`, rồi cho biết trường hợp phù hợp với mỗi kiểu.

**Đáp án:** `std::array` có số phần tử cố định, phù hợp với dãy như 12 tháng. `std::vector` đổi được kích thước, phù hợp khi số phần tử phụ thuộc dữ liệu nhập hoặc thao tác lúc chạy.

## 12. Tóm tắt kiến thức

- Chỉ số dãy bắt đầu từ 0; với `n` phần tử, chỉ số hợp lệ kết thúc ở `n - 1`.
- `std::array` lưu số phần tử cố định; `std::vector` đổi được kích thước.
- `[]` không kiểm tra biên, còn `at()` kiểm tra và báo ngoại lệ khi chỉ số sai.
- `push_back` thêm cuối, `pop_back` xóa cuối; duyệt bằng vòng lặp theo phần tử thường rõ ràng.
- Thay đổi cấu trúc vector có thể làm iterator, con trỏ và tham chiếu mất hiệu lực.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ reference: `std::array`, `std::vector`
- C++ Core Guidelines

## 14. Bài học tiếp theo

[Con trỏ, tham chiếu và quyền sở hữu](./04-con-tro-tham-chieu-va-quyen-so-huu.md) giúp bạn hiểu sâu hơn cách biểu diễn địa chỉ và cách quản lý vòng đời dữ liệu.
