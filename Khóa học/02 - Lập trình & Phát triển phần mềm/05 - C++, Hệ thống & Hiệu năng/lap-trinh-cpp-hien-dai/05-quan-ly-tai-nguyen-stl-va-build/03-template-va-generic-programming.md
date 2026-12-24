---
id: "cpp--25"
title: "Template và generic programming"
description: "Giải thích và vận dụng template, suy luận tham số, concept cùng cách xử lý lỗi biên dịch trong mã tổng quát."
order: 3
duration: 28
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "template", "generic-programming"]
objectives:
  - "Giải thích function template, class template và instantiation."
  - "So sánh suy luận tham số với chỉ định kiểu tường minh."
  - "Vận dụng template với container và ràng buộc concept."
  - "Đọc lỗi biên dịch thường gặp và nhận ra abstraction không cần thiết."
prerequisites:
  - "STL: container, iterator và thuật toán"
assessment: true
---

# Template và generic programming

> [!SUMMARY] Tóm tắt nhanh
> Template giúp viết thuật toán và kiểu dữ liệu dùng được với nhiều kiểu cụ thể, trong khi vẫn được kiểm tra và tạo mã khi biên dịch.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [STL: container, iterator và thuật toán](./02-stl-container-iterator-va-thuat-toan.md), bạn đã gặp các container và thuật toán có thể làm việc với nhiều kiểu phần tử. Template là một cơ chế nền tảng giúp hiện thực tính tổng quát đó trong C++. Thay vì viết một hàm riêng cho `int`, `double` và từng kiểu khác, ta mô tả một khuôn mẫu có tham số kiểu. Trình biên dịch dùng khuôn mẫu ấy để tạo phiên bản phù hợp khi chương trình cần.

## 2. Mục tiêu học tập

- [ ] Giải thích function template, class template và instantiation.
- [ ] So sánh suy luận tham số với chỉ định kiểu tường minh.
- [ ] Vận dụng template với container và ràng buộc concept.
- [ ] Đọc lỗi biên dịch thường gặp và nhận ra abstraction không cần thiết.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết container, iterator và thuật toán trong [STL: container, iterator và thuật toán](./02-stl-container-iterator-va-thuat-toan.md). Hãy nhớ `std::vector` lưu dãy phần tử và `std::sort` sắp xếp qua iterator; template cho phép những công cụ như vậy làm việc với nhiều kiểu.

## 4. Thử đoán trước

1. Hàm tính giá trị lớn hơn có cần viết hai phiên bản cho `int` và `double` không?
2. Nếu truyền hai đối số khác kiểu vào cùng một template, trình biên dịch có luôn tự chọn được một kiểu không?
3. Vì sao một template có thể biên dịch được khi khai báo nhưng lỗi chỉ xuất hiện lúc được gọi?

## 5. Kiến thức cốt lõi

### 5.1. Khuôn mẫu hàm

**Function template** (khuôn mẫu hàm) mô tả một họ hàm. Tham số kiểu thường được khai báo với `typename` hoặc `class`; trong ngữ cảnh này hai từ khóa có cùng ý nghĩa.

```cpp
template <typename T>
T lon_hon(T a, T b) {
    return (a < b) ? b : a;
}
```

`T` chưa phải kiểu cụ thể. Khi gọi `lon_hon(3, 8)`, trình biên dịch suy luận `T` là `int`; khi gọi với hai giá trị `double`, nó suy luận `T` là `double`. Cùng một định nghĩa tạo ra các phiên bản hàm cho các kiểu được sử dụng.

### 5.2. Suy luận và khởi tạo phiên bản

**Template argument deduction** (suy luận tham số template) là quá trình trình biên dịch xác định tham số template từ đối số hàm. **Instantiation** (khởi tạo phiên bản template) là việc tạo thực thể hàm hoặc lớp cụ thể từ khuôn mẫu khi cần.

Có thể chỉ định kiểu tường minh: `lon_hon<double>(3, 8.5)`. Khi suy luận, các đối số tương ứng thường phải khớp kiểu; `lon_hon(3, 8.5)` có thể thất bại vì một đối số gợi ý `int`, đối số kia gợi ý `double`. Chỉ định `double` giúp thống nhất kiểu template, sau đó đối số có thể chuyển đổi phù hợp.

### 5.3. Khuôn mẫu lớp

**Class template** (khuôn mẫu lớp) mô tả một họ lớp. Chẳng hạn `std::vector<int>` và `std::vector<double>` là các kiểu khác nhau được tạo từ khuôn mẫu `std::vector` với tham số kiểu khác nhau.

```cpp
template <typename T>
class HopGiaTri {
public:
    explicit HopGiaTri(T gia_tri) : gia_tri_(gia_tri) {}
    const T& lay() const { return gia_tri_; }
private:
    T gia_tri_;
};
```

Dùng `HopGiaTri<int> so{42};` tạo lớp chứa `int`. Khác với function template, khi dùng class template thường cần nêu kiểu trong dấu ngoặc nhọn (một số trường hợp có thể suy luận từ constructor, nhưng không cần dựa vào đó ở bước đầu).

### 5.4. Mã tổng quát với container

**Generic programming** (lập trình tổng quát) tập trung viết thuật toán theo khả năng mà kiểu dữ liệu cung cấp, thay vì gắn với một kiểu cụ thể. Một hàm template nhận cặp iterator có thể xử lý nhiều container nếu iterator hỗ trợ phép toán cần thiết.

```cpp
template <typename It>
auto tong(It dau, It cuoi) {
    using GiaTri = typename std::iterator_traits<It>::value_type;
    GiaTri ket_qua{};
    for (; dau != cuoi; ++dau) ket_qua += *dau;
    return ket_qua;
}
```

Hàm chỉ cần `!=`, `++`, giải tham chiếu và phép `+=` trên giá trị. Nó không cần biết dữ liệu đến từ `std::vector` hay container khác. Khả năng thực tế tùy thuộc các thao tác kiểu cung cấp.

### 5.5. Concept ràng buộc kiểu

**Concept** (khái niệm ràng buộc) đặt tên cho tập yêu cầu mà một kiểu phải đáp ứng. Từ C++20, concept giúp diễn đạt điều kiện template rõ hơn, thường làm thông báo lỗi dễ hiểu hơn.

```cpp
#include <concepts>

template <std::totally_ordered T>
T lon_hon(T a, T b) {
    return (a < b) ? b : a;
}
```

`std::totally_ordered` yêu cầu kiểu có các phép so sánh theo quan hệ thứ tự toàn phần. Ràng buộc không biến mọi thao tác thành hợp lệ; nó làm rõ điều kiện áp dụng.

| Cách viết | Ý nghĩa | Ví dụ |
|---|---|---|
| Function template | Tạo họ hàm | Hàm lấy giá trị lớn hơn |
| Class template | Tạo họ kiểu | Hộp chứa một giá trị kiểu `T` |
| Concept | Nêu yêu cầu cho tham số | Kiểu có thể so sánh |

### 5.6. Luồng tạo mã

```mermaid
flowchart LR
 A["Định nghĩa template"] --> B["Lời gọi với kiểu cụ thể"]
 B --> C["Suy luận hoặc chỉ định tham số"]
 C --> D["Kiểm tra yêu cầu và tạo phiên bản"]
 D --> E["Mã cụ thể được biên dịch"]
```

## 6. Giải thích chi tiết

Template không phải cơ chế chạy động. Trình biên dịch kiểm tra và tạo phiên bản cụ thể dựa trên cách dùng; vì thế nhiều lỗi xuất hiện khi template được khởi tạo, chứ không nhất thiết ngay tại dòng định nghĩa. Khả năng tạo mã chuyên biệt cho kiểu cụ thể cũng giúp trình biên dịch tối ưu tốt, nhưng không có nghĩa mọi template tự động nhanh hơn mọi thiết kế khác.

> [!TIP] Đọc lỗi từ gốc
> Tìm dòng đầu tiên trong mã của bạn được nhắc tới, kiểu template đang được khởi tạo và biểu thức cụ thể bị từ chối. Các dòng sâu trong thư viện có thể chỉ là nơi lỗi lan tới.

Nếu thông báo dài, hãy tìm phần nói rằng không có phép toán phù hợp, không suy luận được tham số, hoặc ràng buộc không thỏa. Sau đó đối chiếu yêu cầu của hàm với kiểu thực tế: kiểu có phép so sánh không, iterator có giải tham chiếu được không, các đối số có thống nhất kiểu không.

> [!WARNING] Tránh tổng quát quá mức
> Đừng tạo một framework template nhiều tham số cho thao tác chỉ dùng một lần với một kiểu. Template hữu ích khi có nhu cầu tái sử dụng thực sự; độ phức tạp, thông báo lỗi và thời gian biên dịch cũng là chi phí thiết kế.

Concept nên phản ánh yêu cầu thật. Nếu hàm chỉ dùng `a < b`, một ràng buộc rộng hoặc không liên quan có thể gây hiểu nhầm. Với container, ưu tiên yêu cầu các thao tác cần thiết thay vì mặc định phụ thuộc vào một container cụ thể.

## 7. Ví dụ minh họa

Giả sử chương trình cần tính tổng các phần tử trong `std::vector<int>` và `std::vector<double>`. Viết hai hàm gần như giống nhau sẽ lặp logic. Ta dùng hàm `tong` ở mục 5.4.

1. Truyền `begin()` và `end()` của vector số nguyên. Iterator cho biết kiểu giá trị là `int`, nên `ket_qua` khởi đầu bằng `int{}` và cộng từng phần tử.
2. Truyền iterator của vector `double`. Cùng thuật toán hoạt động với kiểu giá trị `double`.
3. Không truyền toàn bộ container vào trong hàm, mà truyền phạm vi iterator. Điều này cho phép dùng một phần dãy hoặc container khác có iterator đáp ứng các thao tác cần thiết.
4. Nếu kiểu phần tử không hỗ trợ `+=` với giá trị của nó, lỗi sẽ nảy sinh khi template được khởi tạo. Khi ấy hoặc kiểu không phù hợp, hoặc thuật toán cần được thiết kế lại.

## 8. Thực hành

Viết một function template `dem_lon_hon` nhận hai iterator và một ngưỡng, đếm số phần tử lớn hơn ngưỡng. Thử dùng với `std::vector<int>`; sau đó thêm concept hoặc giải thích bằng lời yêu cầu tối thiểu đối với kiểu phần tử và iterator.

- [ ] Khai báo tham số iterator bằng `template <typename It>`.
- [ ] Duyệt từ iterator đầu đến iterator cuối.
- [ ] So sánh phần tử với ngưỡng và tăng bộ đếm.
- [ ] Thử gọi với iterator của vector số nguyên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
template <typename It, typename T>
int dem_lon_hon(It dau, It cuoi, const T& nguong) {
    int dem = 0;
    for (; dau != cuoi; ++dau) {
        if (*dau > nguong) ++dem;
    }
    return dem;
}
```

Mã yêu cầu iterator có thể so sánh với iterator cuối, tăng được và giải tham chiếu. Giá trị phần tử cần so sánh được với ngưỡng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm template với macro** — template được phân tích kiểu và kiểm tra bởi trình biên dịch; macro chủ yếu thay thế văn bản trước khi biên dịch.
- **Nhầm suy luận với chuyển đổi kiểu** — suy luận xác định tham số template từ đối số; chuyển đổi đối số xảy ra theo kiểu hàm đã xác định.
- **Nhầm khai báo với khởi tạo phiên bản** — định nghĩa template chưa tạo mọi biến thể; lỗi có thể chỉ lộ ra khi dùng với kiểu cụ thể.
- **Nhầm concept với chuyển đổi kiểu** — concept kiểm tra yêu cầu; nó không tự thêm phép toán mà kiểu chưa có.

## 10. Giải thích bằng lời của bạn

1. Template giải quyết sự lặp lại nào trong chương trình của bạn?
2. Hãy mô tả khác nhau giữa suy luận tham số và chỉ định tường minh.
3. Một thuật toán dùng iterator cần những thao tác gì, và vì sao?
4. Khi nào concept giúp người đọc hiểu giao diện template hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Function template phù hợp nhất khi nào?

A. Khi một thuật toán cần áp dụng cho nhiều kiểu đáp ứng cùng yêu cầu  
B. Khi muốn thay thế mọi kiểm tra kiểu bằng thao tác văn bản  
C. Khi chỉ cần lưu một số nguyên duy nhất trong chương trình  
D. Khi muốn lựa chọn hàm hoàn toàn tại thời điểm chạy  

**Đáp án:** A. **Giải thích:** Template mô tả họ hàm theo tham số kiểu; macro thay văn bản, còn lựa chọn chạy động là vấn đề khác.

### Câu 2

Điều gì mô tả đúng instantiation của template?

A. Đổi tên tham số kiểu trong mã nguồn bằng tay  
B. Tạo phiên bản cụ thể từ template khi dùng với tham số cụ thể  
C. Chuyển mọi kiểu dữ liệu thành chuỗi trước khi biên dịch  
D. Chạy template một lần để xác định kiểu lúc chương trình hoạt động  

**Đáp án:** B. **Giải thích:** Instantiation tạo thực thể cụ thể phục vụ cách dùng; không phải đổi tên thủ công hay xác định kiểu lúc chạy.

### Câu 3

Với `template <typename T> T lon_hon(T, T)`, vì sao lời gọi `lon_hon(2, 3.5)` có thể không suy luận được `T`?

A. Vì template chỉ hỗ trợ kiểu số nguyên  
B. Vì kiểu trả về không được phép là `T`  
C. Vì hai đối số gợi ý hai kiểu `T` khác nhau  
D. Vì mọi đối số template phải là con trỏ  

**Đáp án:** C. **Giải thích:** Một đối số gợi ý `int`, còn lại `double`; chỉ định kiểu tường minh hoặc thiết kế tham số phù hợp giải quyết khác biệt.

### Câu 4

Concept hữu ích cho điều nào? (chọn nhiều)

A. Nêu rõ tập yêu cầu mà kiểu template cần đáp ứng  
B. Bảo đảm mọi template chạy nhanh hơn hàm thông thường  
C. Tự tạo phép toán còn thiếu cho một kiểu  
D. Giúp giới hạn kiểu chấp nhận và làm giao diện rõ hơn  

**Đáp án:** A, D. **Giải thích:** Concept biểu đạt và kiểm tra yêu cầu; nó không tự cài phép toán, cũng không bảo đảm hiệu năng.

### Câu 5

Đúng hay sai: Một template có thể chỉ phát sinh lỗi khi được khởi tạo với kiểu cụ thể.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nhiều biểu thức phụ thuộc tham số kiểu chỉ được kiểm tra đầy đủ khi template được dùng.

### Câu 6

Khi hàm tổng quát nhận cặp iterator, điều gì giúp nó làm việc với nhiều container?

A. Mọi container đều có cùng cách lưu trữ vật lý  
B. Mã chỉ dùng những thao tác iterator mà thuật toán cần  
C. Hàm luôn chuyển container thành mảng tĩnh  
D. Trình biên dịch bỏ qua kiểu phần tử  

**Đáp án:** B. **Giải thích:** Mã tổng quát dựa trên giao diện và thao tác cần dùng, không đòi cùng cách lưu trữ.

### Câu 7

Vì sao nên tránh abstraction template không cần thiết?

A. Vì template không thể tái sử dụng giữa các hàm  
B. Vì template chỉ có thể làm việc với container chuẩn  
C. Vì mọi tham số kiểu đều làm chương trình sai  
D. Vì độ phức tạp và thông báo lỗi có thể tăng mà không đem lại lợi ích tương xứng  

**Đáp án:** D. **Giải thích:** Tính tổng quát có chi phí đọc hiểu và bảo trì; chỉ nên thêm khi có nhu cầu thực.

### Câu 8

Nêu ngắn gọn cách tiếp cận khi gặp lỗi dài trong lúc khởi tạo template. **Đáp án:** Xác định kiểu cụ thể và lời gọi gây lỗi, tìm biểu thức hoặc thao tác bị từ chối, rồi đối chiếu với yêu cầu của template. Thông báo sâu trong thư viện có thể chỉ là hậu quả của một thao tác không hợp lệ ở cách dùng.

## 12. Tóm tắt kiến thức

- Function template và class template mô tả họ hàm và họ kiểu.
- Trình biên dịch suy luận tham số hoặc nhận kiểu được chỉ định, rồi khởi tạo phiên bản cụ thể.
- Mã tổng quát với iterator dựa trên thao tác cần thiết, không phụ thuộc cứng vào một container.
- Concept từ C++20 biểu đạt và ràng buộc yêu cầu kiểu.
- Đọc lỗi bằng cách lần về kiểu cụ thể và thao tác không hợp lệ; tránh tổng quát hóa không có lợi ích.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Templates: The Complete Guide
- C++ Core Guidelines
- C++20 concepts

## 14. Bài học tiếp theo

Tiếp tục với [Tổ chức dự án, header và build hiện đại](./04-to-chuc-du-an-header-va-build-hien-dai.md) để hiểu cách đặt mã nguồn, khai báo và cấu hình build trong dự án nhiều tệp.
