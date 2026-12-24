---
id: "cpp--21"
title: "Lớp, đối tượng và đóng gói"
description: "Thiết kế lớp C++ có giao diện rõ ràng, bảo vệ trạng thái hợp lệ và sử dụng đối tượng an toàn."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "lop", "dong-goi"]
objectives:
  - "Giải thích lớp, đối tượng, thành viên dữ liệu và hàm thành viên."
  - "So sánh private, public, struct và class trong C++."
  - "Vận dụng constructor, destructor và hàm thành viên const để giữ bất biến lớp."
  - "Thiết kế lớp giá trị nhỏ với giao diện rõ ràng và trạng thái hợp lệ."
prerequisites:
  - "Con trỏ, tham chiếu và quyền sở hữu"
assessment: true
---

# Lớp, đối tượng và đóng gói

> [!SUMMARY] Tóm tắt nhanh
> Lớp gom dữ liệu với các thao tác có ý nghĩa, đồng thời giới hạn cách bên ngoài thay đổi trạng thái. Một giao diện gọn giúp đối tượng luôn ở trạng thái hợp lệ và làm chương trình dễ sử dụng hơn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Các biến và hàm riêng lẻ phù hợp với thao tác nhỏ, nhưng khi dữ liệu liên quan phải luôn nhất quán, chương trình cần một ranh giới rõ ràng. C++ cung cấp lớp để mô tả một kiểu dữ liệu mới gồm trạng thái và hành vi. Bài này nối tiếp việc học tham chiếu, con trỏ và quyền sở hữu bằng cách chuyển trọng tâm sang đối tượng có giao diện và quy tắc sử dụng cụ thể. Đây là nền tảng để học RAII, STL và các lớp lớn hơn ở module tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích lớp, đối tượng, thành viên dữ liệu và hàm thành viên.
- [ ] So sánh `private`, `public`, `struct` và `class` trong C++.
- [ ] Vận dụng constructor, destructor và hàm thành viên `const` để giữ bất biến lớp.
- [ ] Thiết kế lớp giá trị nhỏ với giao diện rõ ràng và trạng thái hợp lệ.

## 3. Kiến thức cần chuẩn bị

Đọc [Con trỏ, tham chiếu và quyền sở hữu](./04-con-tro-tham-chieu-va-quyen-so-huu.md) trước để ôn tham chiếu và cách truyền đối tượng vào hàm. Cần nhớ rằng một biến có kiểu xác định cách diễn giải dữ liệu, còn hàm nhận tham số và thực hiện thao tác. Một đối tượng C++ cũng có kiểu, nhưng kiểu do ta định nghĩa có thể quy định cả thao tác hợp lệ lẫn quyền truy cập trạng thái.

## 4. Thử đoán trước

1. Nếu mọi mã trong chương trình đều có thể tự sửa số dư tài khoản, lỗi nào có thể phát sinh?
2. Một hàm chỉ đọc dữ liệu của đối tượng có thể được gọi trên đối tượng `const` không?
3. `class` và `struct` trong C++ khác nhau về khả năng định nghĩa kiểu hay chỉ khác mặc định truy cập?

## 5. Kiến thức cốt lõi

### 5.1. Lớp và đối tượng

**Class** (lớp) là bản mô tả một kiểu do lập trình viên định nghĩa. Nó khai báo dữ liệu mà giá trị của kiểu mang theo và các thao tác áp dụng lên dữ liệu ấy. **Object** (đối tượng) là một thực thể cụ thể của kiểu đó, tồn tại trong chương trình với trạng thái riêng.

Giả sử ta có lớp `Diem2D` mô tả điểm trên mặt phẳng. Lớp quy định mỗi điểm có tọa độ x, y; đối tượng `goc` và `dich` là hai điểm cụ thể, có thể mang tọa độ khác nhau. Khai báo lớp chưa nhất thiết tạo ra một điểm cụ thể; tạo biến kiểu `Diem2D` mới tạo đối tượng.

### 5.2. Thành viên dữ liệu và hàm thành viên

**Data member** (thành viên dữ liệu) là biến được khai báo bên trong lớp, dùng để lưu trạng thái của từng đối tượng. **Member function** (hàm thành viên) là hàm được khai báo trong lớp và có thể làm việc với trạng thái của đối tượng gọi nó. Khi gọi `p.x()`, hàm `x` làm việc với đối tượng `p`; mỗi đối tượng có dữ liệu riêng, còn mã hàm thường được dùng chung.

Sự kết hợp này gắn thao tác với ý nghĩa dữ liệu. Thay vì để nhiều phần chương trình tự tính khoảng cách từ tọa độ, lớp có thể cung cấp hàm `khoang_cach_den`, giúp người gọi không cần phụ thuộc cách lưu tọa độ.

```mermaid
flowchart TD
    A["Lớp Diem2D"] --> B["Thành viên dữ liệu x, y"]
    A --> C["Hàm thành viên khoang_cach_den"]
    D["Đối tượng goc"] --> E["Trạng thái riêng"]
    F["Đối tượng dich"] --> G["Trạng thái riêng"]
```

### 5.3. Đóng gói và quyền truy cập

**Encapsulation** (đóng gói) là thiết kế trong đó lớp kiểm soát cách trạng thái được quan sát và thay đổi. `public` đánh dấu phần giao diện mà mã bên ngoài được phép gọi. `private` giới hạn thành viên cho các hàm của lớp và những thành phần được cấp quyền phù hợp. Có thể dùng `protected` trong thiết kế kế thừa, nhưng ở đây ta tập trung vào ranh giới `public` và `private`.

Nếu tọa độ để `private`, người dùng không thể gán tùy tiện một giá trị không hợp lệ qua `p.x = ...`; họ phải dùng thao tác được lớp công bố. Điều này không phải để che giấu dữ liệu cho có, mà để giữ quy tắc của kiểu tại một nơi.

### 5.4. Constructor, destructor và bất biến lớp

**Constructor** (hàm tạo) là hàm đặc biệt chạy khi đối tượng được khởi tạo. Nó thường nhận dữ liệu ban đầu và thiết lập trạng thái hợp lệ. Constructor có cùng tên lớp, không khai báo kiểu trả về. **Destructor** (hàm hủy) là hàm đặc biệt được gọi khi vòng đời đối tượng kết thúc; tên có dấu `~`. Với lớp nhỏ chỉ chứa số nguyên, destructor mặc định thường đủ. Khi lớp trực tiếp quản lý tài nguyên, destructor là một phần quan trọng của quy tắc vòng đời; nội dung sâu hơn nằm ở bài RAII.

**Class invariant** (bất biến lớp) là điều kiện phải đúng đối với mọi đối tượng hợp lệ, tại những thời điểm mà mã bên ngoài có thể quan sát hoặc sử dụng đối tượng. Ví dụ, với một khoảng đóng, có thể yêu cầu `dau <= cuoi`. Constructor và các hàm thay đổi trạng thái phải bảo toàn điều kiện này. Một lớp không nên tạo đối tượng nửa khởi tạo rồi trông chờ người gọi tự sửa.

### 5.5. Hàm thành viên const

Một hàm thành viên kết thúc bằng `const`, như `int x() const`, cam kết không sửa trạng thái quan sát được của đối tượng thông qua lời gọi đó. Nhờ vậy, hàm đọc có thể gọi trên đối tượng `const`. Hàm thay đổi trạng thái như `di_chuyen` thì không đánh dấu `const`.

Từ khóa `const` ở đây thuộc chữ ký hàm thành viên, khác với việc hàm trả về một giá trị `const`. Nó cho trình biên dịch thêm thông tin để bắt lỗi vô tình sửa dữ liệu và làm giao diện dễ hiểu hơn.

### 5.6. struct và class

Trong C++, `struct` và `class` đều định nghĩa lớp, có thể chứa dữ liệu, hàm, constructor và destructor. Khác biệt mặc định là: thành viên của `struct` mặc định `public`, còn thành viên của `class` mặc định `private`. Cơ sở kế thừa cũng có mặc định khác, nhưng chưa cần dùng trong bài này.

| Dạng khai báo | Truy cập thành viên mặc định | Cách dùng thường thấy |
|---|---|---|
| `struct` | `public` | Kiểu dữ liệu đơn giản, các trường được công khai |
| `class` | `private` | Kiểu có quy tắc và giao diện cần kiểm soát |

Đây là quy ước thiết kế phổ biến, không phải giới hạn của ngôn ngữ. Có thể viết `struct` với thành viên `private` hoặc `class` với thành viên `public`; hãy chọn từ khóa giúp người đọc dự đoán ý đồ.

## 6. Giải thích chi tiết

Đóng gói biến một tập quy tắc thành một giao diện có thể kiểm tra. Nếu số điểm chỉ được nhận giá trị không âm, việc công khai biến `diem` cho phép mọi đoạn mã phá quy tắc. Nếu thay vào đó lớp cung cấp constructor và thao tác kiểm tra đầu vào, lớp trở thành nơi chịu trách nhiệm duy trì điều kiện. Người gọi chỉ cần hiểu thao tác công khai, không cần biết cách dữ liệu được cất bên trong.

> [!TIP] Thiết kế giao diện
> Ưu tiên thao tác thể hiện ý định như `tang_diem()` hoặc `khoang_cach_den()` thay cho các hàm truy cập và sửa từng trường nếu chúng làm lộ cấu trúc bên trong. Một giao diện tốt cho phép người dùng làm điều cần thiết mà không tạo quá nhiều cách phá trạng thái.

Constructor cần xử lý đủ dữ liệu để đối tượng hợp lệ ngay khi được tạo. Nếu một giá trị đầu vào không chấp nhận được, thiết kế có thể từ chối bằng cơ chế lỗi phù hợp hoặc cung cấp constructor chỉ nhận dữ liệu hợp lệ. Không nên âm thầm đặt trạng thái bất ngờ mà người gọi không thể phát hiện.

> [!WARNING] Bảo toàn bất biến
> Không để một thao tác cập nhật nửa chừng rồi trả về khi gặp lỗi. Hãy xác định trước điều kiện hợp lệ và thiết kế thao tác sao cho sau khi hoàn tất, đối tượng vẫn thỏa bất biến.

`const` member function cũng giúp phân biệt thao tác quan sát và thao tác biến đổi. Ví dụ `x()` chỉ đọc nên là `const`; `dat_x()` thay đổi nên không. Khi nhận một đối tượng qua tham chiếu `const`, chỉ những hàm thành viên `const` mới được gọi. Quy tắc này hỗ trợ viết hàm đọc dữ liệu mà không vô tình biến đổi đối số.

Không phải lớp nào cũng cần getter cho từng thành viên. Với kiểu giá trị nhỏ, getter `const` có thể phù hợp để đọc thành phần, nhưng vẫn nên cân nhắc liệu người gọi có thật sự cần biết cấu trúc nội bộ hay chỉ cần một phép tính có ý nghĩa hơn. Tránh thêm setter chung chung nếu nó cho phép trạng thái sai.

## 7. Ví dụ minh họa

Giả sử ta cần kiểu `KhoangDong` biểu diễn khoảng đóng trên trục số, với hai đầu mút và điều kiện đầu trái không lớn hơn đầu phải. Giao diện cho phép tạo khoảng hợp lệ, đọc hai đầu mút, và kiểm tra một giá trị có nằm trong khoảng không.

```cpp
#include <stdexcept>

class KhoangDong {
public:
    KhoangDong(int dau, int cuoi) : dau_(dau), cuoi_(cuoi) {
        if (dau_ > cuoi_) {
            throw std::invalid_argument("dau phai <= cuoi");
        }
    }

    int dau() const { return dau_; }
    int cuoi() const { return cuoi_; }

    bool chua(int gia_tri) const {
        return dau_ <= gia_tri && gia_tri <= cuoi_;
    }

private:
    int dau_;
    int cuoi_;
};
```

Bước đầu tiên là đặt `dau_` và `cuoi_` ở `private`, để bên ngoài không thể sửa trực tiếp. Constructor khởi tạo cả hai thành viên qua danh sách khởi tạo, sau đó kiểm tra điều kiện `dau_ <= cuoi_`; nếu sai, nó ném `std::invalid_argument` thay vì tạo một khoảng không hợp lệ.

Hai hàm `dau()` và `cuoi()` chỉ trả dữ liệu nên được đánh dấu `const`. Hàm `chua()` cũng chỉ quan sát trạng thái. Người gọi có thể tạo một khoảng và kiểm tra giá trị mà không cần biết cách lớp lưu hai đầu mút. Vì các thành viên là số nguyên và lớp không tự quản lý tài nguyên, destructor mặc định đã đáp ứng nhu cầu; không cần viết destructor rỗng.

## 8. Thực hành

Tự thiết kế lớp `PhamViNhietDo` lưu nhiệt độ thấp nhất và cao nhất dạng `double`. Quy ước của bài tập là thấp nhất không lớn hơn cao nhất. Lớp cần cho phép đọc hai đầu mút và kiểm tra một nhiệt độ có nằm trong phạm vi đóng hay không. Không cần viết hàm thay đổi đầu mút.

- [ ] Đặt tên lớp và thành viên dữ liệu dễ hiểu.
- [ ] Để dữ liệu nội bộ ở `private`.
- [ ] Viết constructor nhận hai đầu mút và bảo vệ điều kiện hợp lệ.
- [ ] Đánh dấu các hàm chỉ đọc bằng `const`.
- [ ] Tự thử tạo đối tượng với đầu mút hợp lệ và không hợp lệ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách triển khai là kiểm tra đầu vào trong constructor, giữ thành viên riêng tư và chỉ công bố thao tác đọc:

```cpp
#include <stdexcept>

class PhamViNhietDo {
public:
    PhamViNhietDo(double thap, double cao) : thap_(thap), cao_(cao) {
        if (thap_ > cao_) {
            throw std::invalid_argument("thap phai <= cao");
        }
    }

    double thap_nhat() const { return thap_; }
    double cao_nhat() const { return cao_; }
    bool chua(double nhiet_do) const {
        return thap_ <= nhiet_do && nhiet_do <= cao_;
    }

private:
    double thap_;
    double cao_;
};
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm lớp với đối tượng** — lớp mô tả kiểu; đối tượng là một thực thể cụ thể có trạng thái.
- **Nhầm `private` với dữ liệu không bao giờ truy cập được** — hàm thành viên của lớp vẫn có thể truy cập thành viên riêng tư; chỉ mã bên ngoài bị giới hạn.
- **Nhầm `const` ở hàm thành viên với `const` ở biến** — `const` sau danh sách tham số ràng buộc việc hàm sửa trạng thái đối tượng.
- **Nhầm `struct` và `class` là hai cơ chế khác nhau** — cả hai đều định nghĩa kiểu lớp; mặc định truy cập là khác biệt nổi bật cần nhớ.

## 10. Giải thích bằng lời của bạn

1. Hãy tự giải thích lớp và đối tượng bằng một ví dụ ngoài lớp học.
2. Vì sao dữ liệu riêng tư giúp bảo vệ bất biến lớp?
3. Hãy mô tả constructor cần đảm bảo điều gì trước khi đối tượng được dùng.
4. Khi nào một hàm thành viên nên có `const` ở cuối khai báo?

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào mô tả chính xác một đối tượng trong C++?

A. Một thực thể cụ thể của một kiểu, có trạng thái riêng  
B. Một tệp chứa toàn bộ định nghĩa hàm của chương trình  
C. Một câu lệnh luôn chạy trước hàm `main`  
D. Một tên khác của toán tử điều kiện  

**Đáp án:** A. **Giải thích:** Đối tượng là thực thể cụ thể của kiểu. Các lựa chọn còn lại mô tả sai cấu trúc hoặc cú pháp khác.

### Câu 2

Mặc định, thành viên của khai báo `class` có quyền truy cập nào?

A. `public`  
B. `private`  
C. `protected`  
D. Không có quy tắc mặc định  

**Đáp án:** B. **Giải thích:** Thành viên của `class` mặc định là `private`; `struct` mặc định là `public`.

### Câu 3

Hàm thành viên nào có thể được gọi trên đối tượng `const`?

A. Hàm sửa thành viên dữ liệu không `mutable`  
B. Hàm không có phần thân  
C. Hàm kết thúc khai báo bằng `const`  
D. Hàm có tên bắt đầu bằng chữ thường  

**Đáp án:** C. **Giải thích:** Hậu tố `const` cam kết hàm không sửa trạng thái đối tượng theo cách thông thường, nên có thể gọi trên đối tượng `const`.

### Câu 4

(chọn nhiều) Những phát biểu nào đúng về constructor và bất biến lớp?

A. Constructor có thể thiết lập trạng thái ban đầu của đối tượng.  
B. Constructor khai báo một kiểu trả về bắt buộc trùng tên lớp.  
C. Các thao tác thay đổi trạng thái nên bảo toàn điều kiện hợp lệ của lớp.  
D. Bất biến lớp chỉ cần đúng ngay sau khi biên dịch.  

**Đáp án:** A, C. **Giải thích:** Constructor khởi tạo trạng thái và thao tác phải duy trì bất biến. Constructor không có kiểu trả về; bất biến là điều kiện về trạng thái đối tượng, không phải thời điểm biên dịch.

### Câu 5

Đúng hay sai: `struct` trong C++ không thể chứa hàm thành viên hoặc constructor.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `struct` có thể chứa hàm thành viên và constructor như `class`; khác biệt mặc định chủ yếu là quyền truy cập thành viên.

### Câu 6

Một lớp có dữ liệu `private` và các hàm đọc `public` đánh dấu `const`. Điều gì được lợi trực tiếp?

A. Mọi hàm trong chương trình đều được quyền sửa dữ liệu riêng tư.  
B. Đối tượng tự động được lưu trên heap.  
C. Trình biên dịch buộc mọi hàm trong lớp phải trả về số nguyên.  
D. Mã bên ngoài dùng được giao diện đọc mà ít nguy cơ sửa trạng thái qua các hàm đó.  

**Đáp án:** D. **Giải thích:** Dữ liệu riêng tư giới hạn việc sửa từ bên ngoài; hàm đọc `const` diễn đạt rõ rằng lời gọi không sửa đối tượng.

### Câu 7

Vì sao destructor mặc định thường đủ cho lớp chỉ chứa hai thành viên `int`?

**Đáp án:** Vì lớp không trực tiếp quản lý tài nguyên cần giải phóng; các thành viên số nguyên không cần thao tác dọn dẹp riêng khi đối tượng kết thúc vòng đời.

## 12. Tóm tắt kiến thức

- Lớp định nghĩa kiểu; đối tượng là một thực thể cụ thể của kiểu ấy.
- Thành viên dữ liệu lưu trạng thái, còn hàm thành viên cung cấp thao tác gắn với trạng thái.
- `private` và `public` tạo ranh giới giao diện để lớp kiểm soát cách dùng dữ liệu.
- Constructor khởi tạo đối tượng; destructor được gọi khi vòng đời kết thúc.
- Bất biến lớp phải được bảo toàn qua khởi tạo và mọi thao tác biến đổi.
- Hàm chỉ đọc nên được đánh dấu `const`; `struct` và `class` khác mặc định truy cập thành viên.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- cppreference: Classes

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Điều khiển, hàm và lớp](./06-on-tap-dieu-khien-ham-va-lop.md) để củng cố cách phối hợp điều khiển, hàm và lớp qua các câu hỏi tổng hợp.
