---
id: "cpp--23"
title: "RAII và quản lý tài nguyên tự động"
description: "Giải thích RAII và vận dụng con trỏ thông minh để quản lý tài nguyên an toàn, kể cả khi có ngoại lệ."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "raii", "quan-ly-tai-nguyen"]
objectives:
  - "Giải thích mối liên hệ giữa vòng đời đối tượng và vòng đời tài nguyên theo RAII."
  - "Mô tả vai trò của constructor và destructor khi quản lý tài nguyên, kể cả khi có ngoại lệ."
  - "So sánh và vận dụng std::unique_ptr, std::shared_ptr và std::weak_ptr đúng lúc."
  - "Nhận diện vòng tham chiếu và chọn cách sở hữu tránh rò rỉ tài nguyên."
prerequisites:
  - "Ôn tập: Điều khiển, hàm và lớp"
assessment: true
---

# RAII và quản lý tài nguyên tự động

> [!SUMMARY] Tóm tắt nhanh
> RAII gắn việc nắm giữ tài nguyên với vòng đời của đối tượng C++, để tài nguyên được giải phóng tự động khi đối tượng kết thúc vòng đời. Bài học giúp chọn đúng con trỏ thông minh và giữ chương trình an toàn khi có ngoại lệ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chương trình có thể sử dụng bộ nhớ động, tệp, khóa đồng bộ hoặc kết nối mạng; mỗi tài nguyên cần được thu hồi đúng lúc. Nếu việc giải phóng phụ thuộc vào việc nhớ gọi một hàm ở mọi nhánh chương trình, một lần `return` sớm hoặc ngoại lệ có thể làm tài nguyên bị giữ lại. C++ hiện đại giải quyết vấn đề này bằng cách giao quyền quản lý cho đối tượng có vòng đời xác định. Bài học nối tiếp phần lớp và quyền sở hữu, rồi chuẩn bị cho việc dùng container và thuật toán STL.

## 2. Mục tiêu học tập

- [ ] Giải thích mối liên hệ giữa vòng đời đối tượng và vòng đời tài nguyên theo RAII.
- [ ] Mô tả vai trò của constructor và destructor khi quản lý tài nguyên, kể cả khi có ngoại lệ.
- [ ] So sánh và vận dụng `std::unique_ptr`, `std::shared_ptr` và `std::weak_ptr` đúng lúc.
- [ ] Nhận diện vòng tham chiếu và chọn cách sở hữu tránh rò rỉ tài nguyên.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Điều khiển, hàm và lớp](../04-dieu-khien-ham-va-mo-hinh-lop/06-on-tap-dieu-khien-ham-va-lop.md). Hai ý cần nhớ: đối tượng được tạo trong một phạm vi thường kết thúc vòng đời khi ra khỏi phạm vi; lớp có thể định nghĩa constructor để thiết lập trạng thái và destructor để dọn dẹp.

## 4. Thử đoán trước

1. Nếu một hàm thoát sớm trước dòng giải phóng bộ nhớ, điều gì có thể xảy ra?
2. Vì sao destructor vẫn hữu ích khi một phép toán ném ngoại lệ?
3. Khi hai đối tượng cùng cần truy cập một dữ liệu, có nhất thiết cả hai cùng sở hữu dữ liệu đó không?

## 5. Kiến thức cốt lõi

### 5.1. Tài nguyên và RAII

**Resource** (tài nguyên) là thứ chương trình có được quyền sử dụng và cần trả lại hoặc đóng khi xong: vùng nhớ động, tệp đã mở, mutex đang khóa hay socket. **Resource Acquisition Is Initialization**, thường viết tắt là **RAII** (nhận tài nguyên khi khởi tạo), là cách thiết kế trong đó một đối tượng tiếp nhận quyền sở hữu tài nguyên trong quá trình khởi tạo và giải phóng tài nguyên trong destructor.

Trực giác rất đơn giản: thay vì ghi nhớ “đã mở thì phải đóng ở mọi lối ra”, ta đặt tài nguyên vào một đối tượng có phạm vi sống rõ ràng. Khi đối tượng hết vòng đời, destructor chạy và thu hồi tài nguyên. Đây là liên kết giữa **object lifetime** (vòng đời đối tượng) và vòng đời tài nguyên.

### 5.2. Constructor, destructor và ngoại lệ

**Constructor** (hàm tạo) đưa đối tượng vào trạng thái hợp lệ; **destructor** (hàm hủy) dọn những gì đối tượng đang sở hữu. Với đối tượng tự động trong một phạm vi, destructor được gọi khi phạm vi kết thúc, kể cả khi luồng điều khiển rời phạm vi do `return` hoặc ngoại lệ truyền ra ngoài.

```cpp
#include <fstream>
#include <string>

void ghi_tieu_de(const std::string& duong_dan) {
    std::ofstream tep(duong_dan);
    if (!tep) {
        throw std::runtime_error("Khong mo duoc tep");
    }
    tep << "Bao cao\n";
}
```

`std::ofstream` là đối tượng quản lý tệp theo RAII. Khi hàm kết thúc, đối tượng đóng tệp; nếu ném ngoại lệ sau khi mở thành công, quá trình dọn dẹp đối tượng vẫn diễn ra khi ngăn xếp được tháo gỡ. Cần thêm `#include <stdexcept>` nếu dùng `std::runtime_error` trong đoạn mã.

### 5.3. Ba loại con trỏ thông minh

**Smart pointer** (con trỏ thông minh) là đối tượng thư viện chuẩn thể hiện và quản lý quyền sở hữu vùng nhớ động. Chúng nằm trong `<memory>`.

| Kiểu | Quyền sở hữu | Khi nào giải phóng | Cách dùng điển hình |
|---|---|---|---|
| `std::unique_ptr<T>` | Một chủ sở hữu duy nhất | Khi chủ sở hữu kết thúc vòng đời hoặc được thay thế | Mặc định cho sở hữu động |
| `std::shared_ptr<T>` | Nhiều chủ sở hữu cùng chia sẻ | Khi chủ sở hữu chia sẻ cuối cùng kết thúc vòng đời | Chỉ khi nhiều nơi thực sự cùng sở hữu |
| `std::weak_ptr<T>` | Không sở hữu; quan sát đối tượng do `shared_ptr` quản lý | Không quyết định thời điểm giải phóng | Tham chiếu quan sát, phá vòng sở hữu |

`unique_ptr` không sao chép được nhưng có thể chuyển quyền sở hữu bằng `std::move`. `shared_ptr` đếm các chủ sở hữu chia sẻ; `weak_ptr` có thể kiểm tra đối tượng còn sống bằng `lock()`, trả về một `shared_ptr` tạm nếu còn tồn tại.

### 5.4. Sơ đồ quyết định quyền sở hữu

```mermaid
flowchart TD
A["Một chủ sở hữu rõ ràng"] --> B["std unique_ptr"]
A --> C["Nhiều nơi cùng sở hữu thật sự"]
C --> D["std shared_ptr"]
D --> E["Quan sát không sở hữu hoặc phá vòng"]
E --> F["std weak_ptr"]
```

Mặc định hãy dùng sở hữu đơn nhất. Chỉ chọn `shared_ptr` khi vòng đời tài nguyên cần kéo dài đến khi chủ sở hữu chia sẻ cuối cùng không còn. Mã dùng `new` và `delete` thủ công dễ bỏ sót nhánh lỗi, nên trong luồng thông thường hãy dùng `std::make_unique` hoặc `std::make_shared`.

## 6. Giải thích chi tiết

### 6.1. Vì sao RAII an toàn khi có ngoại lệ

Khi ngoại lệ thoát khỏi một hàm, C++ tháo gỡ các đối tượng tự động đã được tạo trong những phạm vi bị rời. Destructor của chúng được gọi. Vì vậy, nếu tài nguyên được gắn với các đối tượng RAII, dọn dẹp không phụ thuộc vào một dòng lệnh cuối hàm mà mọi nhánh phải nhớ chạy.

Điều này không có nghĩa destructor nên ném ngoại lệ. Destructor thường cần hoàn tất dọn dẹp một cách đáng tin cậy; ném ngoại lệ trong lúc một ngoại lệ khác đang truyền có thể khiến chương trình kết thúc bất thường. Hãy thiết kế destructor không ném và báo lỗi của thao tác chính qua một giao diện phù hợp.

> [!TIP] Ưu tiên RAII
> Dùng lớp thư viện chuẩn như `std::vector`, `std::string`, `std::ifstream` hoặc con trỏ thông minh để tài nguyên được giữ trong đối tượng. Chỉ tự viết lớp quản lý tài nguyên khi cần một kiểu tài nguyên hoặc quy tắc sở hữu đặc thù.

### 6.2. Chọn đúng con trỏ thông minh

`std::unique_ptr<T>` biểu đạt rằng một đối tượng chịu trách nhiệm sở hữu tài nguyên. Nó phù hợp làm lựa chọn mặc định cho cấp phát động khi thật sự cần cấp phát động. Truyền `unique_ptr` bằng `std::move` là thao tác chuyển giao, không tạo chủ sở hữu thứ hai.

`std::shared_ptr<T>` hữu ích khi nhiều thành phần độc lập thật sự phải giữ đối tượng sống. Nhưng việc chia sẻ làm phức tạp mô hình vòng đời và có chi phí quản lý bộ đếm tham chiếu. Đừng dùng nó chỉ vì muốn truyền con trỏ dễ dàng; tham chiếu hoặc con trỏ không sở hữu có thể diễn đạt việc mượn dữ liệu tốt hơn.

`std::weak_ptr<T>` thường dùng với cấu trúc có liên kết hai chiều hoặc cache quan sát đối tượng. Nó không giữ đối tượng sống. Trước khi truy cập, gọi `lock()` và kiểm tra kết quả.

> [!WARNING] Tránh vòng sở hữu
> Nếu hai đối tượng giữ `shared_ptr` trỏ đến nhau, mỗi đối tượng vẫn thấy còn chủ sở hữu kia. Bộ đếm không về không, nên destructor không chạy và tài nguyên có thể bị giữ mãi. Chuyển một chiều liên kết sang `weak_ptr` khi liên kết đó chỉ cần quan sát.

### 6.3. Giới hạn và thực hành tốt

RAII quản lý vòng đời, không tự động làm mọi thao tác thành công. Mở tệp vẫn có thể thất bại; cần kiểm tra trạng thái. Tương tự, `weak_ptr::lock()` có thể thất bại nếu đối tượng đã bị hủy. `shared_ptr` cũng không làm dữ liệu được chia sẻ an toàn đồng thời; quản lý vòng đời và đồng bộ truy cập là hai vấn đề khác nhau.

Tránh gọi `delete` thủ công cho đối tượng vốn do smart pointer sở hữu. Tránh tạo hai `shared_ptr` độc lập từ cùng một con trỏ thô, vì chúng có thể cùng cố hủy một đối tượng. Tạo chủ sở hữu qua `make_unique` hoặc `make_shared`, và ghi rõ API nhận quyền sở hữu hay chỉ mượn.

## 7. Ví dụ minh họa

Giả sử một bộ phân tích cần tạo bộ đếm động để chuyển quyền sở hữu cho đối tượng xử lý. Chọn `unique_ptr`, vì chỉ có một chủ sở hữu.

```cpp
#include <memory>

struct Dem {
    int gia_tri = 0;
};

std::unique_ptr<Dem> tao_dem() {
    auto dem = std::make_unique<Dem>();
    dem->gia_tri = 1;
    return dem;
}

int main() {
    auto dem_chinh = tao_dem();
    auto dem_phu = std::move(dem_chinh);
    return dem_phu->gia_tri;
}
```

Bước một, `make_unique` tạo đối tượng và trả về chủ sở hữu đơn nhất. Bước hai, hàm trả đối tượng; quyền sở hữu được chuyển ra ngoài. Bước ba, `std::move` chuyển quyền từ `dem_chinh` sang `dem_phu`, nên chỉ `dem_phu` sở hữu. Khi `dem_phu` kết thúc vòng đời, vùng nhớ được giải phóng tự động. Không cần viết `delete`.

Nếu nhiều thành phần phải giữ bộ đếm sống độc lập, có thể cân nhắc `shared_ptr`. Nếu một thành phần chỉ cần biết bộ đếm còn tồn tại hay không, dùng `weak_ptr` để tránh kéo dài vòng đời không cần thiết.

## 8. Thực hành

Viết một hàm tạo đối tượng `TepDoc` lưu `std::ifstream` làm thành viên và nhận đường dẫn trong constructor. Hàm `doc_mot_dong` trả về một dòng đọc được hoặc trạng thái hết dữ liệu. Hãy đảm bảo tệp được đóng tự động khi `TepDoc` kết thúc vòng đời.

- [ ] Dùng `std::ifstream` làm thành viên RAII, không gọi `delete`.
- [ ] Kiểm tra được trường hợp mở tệp thất bại.
- [ ] Giải thích điều gì xảy ra nếu ngoại lệ rời khỏi hàm gọi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```cpp
#include <fstream>
#include <stdexcept>
#include <string>

class TepDoc {
public:
    explicit TepDoc(const std::string& duong_dan) : tep_(duong_dan) {
        if (!tep_) {
            throw std::runtime_error("Khong mo duoc tep");
        }
    }

    bool doc_mot_dong(std::string& dong) {
        return static_cast<bool>(std::getline(tep_, dong));
    }

private:
    std::ifstream tep_;
};
```

`ifstream` tự đóng khi thành viên bị hủy. Nếu constructor ném ngoại lệ, các thành viên đã khởi tạo cũng được hủy; nếu một hàm dùng `TepDoc` ném ngoại lệ, đối tượng tự động sẽ được dọn khi phạm vi kết thúc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sở hữu với truy cập** — có thể truy cập một đối tượng mà không sở hữu nó; chỉ chủ sở hữu quyết định thời điểm tài nguyên được giải phóng.
- **Nhầm `weak_ptr` với `shared_ptr`** — `weak_ptr` không giữ đối tượng sống; cần `lock()` trước khi dùng.
- **Nhầm chuyển `unique_ptr` với sao chép** — chuyển bằng `std::move` làm chủ cũ mất quyền sở hữu.
- **Nhầm RAII với không cần kiểm tra lỗi** — RAII dọn dẹp vòng đời, còn mở tệp hoặc thao tác tài nguyên vẫn có thể thất bại.

## 10. Giải thích bằng lời của bạn

1. Vì sao gắn tài nguyên vào vòng đời đối tượng giúp tránh quên dọn dẹp?
2. Constructor và destructor lần lượt chịu trách nhiệm gì?
3. Trường hợp nào nên chọn `unique_ptr`, và khi nào `shared_ptr` hợp lý?
4. `weak_ptr` giúp phá vòng tham chiếu như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

RAII gắn thời điểm giải phóng tài nguyên với điều gì?

A. Số lần một hàm được gọi  
B. Vòng đời của đối tượng quản lý tài nguyên  
C. Thời điểm chương trình được biên dịch  
D. Giá trị trả về của mọi hàm  

**Đáp án:** B. **Giải thích:** Destructor của đối tượng quản lý tài nguyên dọn dẹp khi đối tượng kết thúc vòng đời; các lựa chọn khác không xác định quyền sở hữu.

### Câu 2

Khi nào `std::unique_ptr<T>` phù hợp nhất?

A. Khi nhiều chủ sở hữu phải giữ đối tượng sống  
B. Khi chỉ cần quan sát đối tượng có thể đã hết vòng đời  
C. Khi có một chủ sở hữu duy nhất cho đối tượng động  
D. Khi muốn bỏ qua hoàn toàn quản lý vòng đời  

**Đáp án:** C. **Giải thích:** `unique_ptr` biểu đạt sở hữu đơn nhất. `shared_ptr` phù hợp chia sẻ, `weak_ptr` chỉ quan sát, còn không quản lý vòng đời có thể gây lỗi.

### Câu 3

Một `weak_ptr` được dùng để kiểm tra đối tượng còn sống trước khi truy cập bằng cách nào?

A. Gọi `lock()` và kiểm tra `shared_ptr` nhận được  
B. Gọi `delete` trên địa chỉ đối tượng  
C. Sao chép nó thành `unique_ptr`  
D. Đọc trực tiếp dữ liệu nội bộ của bộ đếm  

**Đáp án:** A. **Giải thích:** `lock()` trả về `shared_ptr` rỗng nếu đối tượng đã hết vòng đời; các lựa chọn khác không phải cách dùng hợp lệ.

### Câu 4

Cách nào giúp tránh vòng sở hữu khi hai đối tượng có liên kết qua lại? (chọn nhiều)

A. Dùng `shared_ptr` cho cả hai chiều để bộ đếm luôn dương  
B. Dùng `weak_ptr` cho liên kết chỉ quan sát  
C. Dùng `unique_ptr` ở cả hai chiều cùng sở hữu một đối tượng  
D. Xác định một chiều sở hữu và chiều kia không sở hữu  

**Đáp án:** B, D. **Giải thích:** `weak_ptr` và mô hình sở hữu một chiều tránh giữ lẫn nhau. Hai chiều `shared_ptr` gây vòng tham chiếu; hai `unique_ptr` không thể cùng sở hữu một đối tượng.

### Câu 5

Đúng hay sai: Destructor của một đối tượng tự động được gọi khi ngoại lệ rời khỏi phạm vi chứa đối tượng đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi ngăn xếp được tháo gỡ do ngoại lệ, destructor của các đối tượng tự động trong phạm vi bị rời được gọi.

### Câu 6

Vì sao destructor quản lý tài nguyên nên tránh ném ngoại lệ?

A. Vì destructor chỉ được phép chứa câu lệnh `return`  
B. Vì ngoại lệ phát ra trong lúc một ngoại lệ khác đang truyền có thể kết thúc chương trình bất thường  
C. Vì destructor không được gọi khi phạm vi kết thúc  
D. Vì mọi thao tác dọn dẹp đều không thể thất bại  

**Đáp án:** B. **Giải thích:** Ném ngoại lệ từ destructor trong lúc tháo gỡ ngoại lệ có thể dẫn tới `std::terminate`; các lựa chọn còn lại sai về quy tắc C++.

### Câu 7

Giải thích ngắn vì sao `std::shared_ptr` có thể gây rò rỉ khi hai đối tượng giữ `shared_ptr` đến nhau, và nêu một cách khắc phục.  

**Đáp án:** Mỗi đối tượng giữ bộ đếm tham chiếu của đối tượng kia lớn hơn không, nên cả hai không được hủy. Có thể đổi một liên kết chỉ dùng để quan sát thành `std::weak_ptr`.

## 12. Tóm tắt kiến thức

- RAII gắn việc nắm giữ tài nguyên với vòng đời của đối tượng và dùng destructor để thu hồi.
- Constructor thiết lập trạng thái sở hữu; destructor chạy khi đối tượng kết thúc phạm vi, kể cả khi có ngoại lệ.
- Ưu tiên `std::unique_ptr` cho sở hữu đơn nhất; chỉ dùng `std::shared_ptr` khi thực sự có nhiều chủ sở hữu.
- `std::weak_ptr` quan sát mà không sở hữu, giúp tránh vòng tham chiếu.
- Dùng lớp RAII và smart pointer trong luồng thông thường thay cho `new`/`delete` thủ công.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- cppreference: RAII và smart pointers

## 14. Bài học tiếp theo

Học tiếp [STL: container, iterator và thuật toán](./02-stl-container-iterator-va-thuat-toan.md) để biết cách các container thư viện chuẩn quản lý dữ liệu và phối hợp với thuật toán.
