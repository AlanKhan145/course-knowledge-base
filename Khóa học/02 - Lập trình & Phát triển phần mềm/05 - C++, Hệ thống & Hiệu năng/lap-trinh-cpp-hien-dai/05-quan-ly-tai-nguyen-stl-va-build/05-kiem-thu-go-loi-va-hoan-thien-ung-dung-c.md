---
id: "cpp--27"
title: "Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++"
description: "Bạn sẽ biết cách đọc lỗi build, kiểm tra chương trình bằng debugger và kiểm thử hàm, lớp trước khi hoàn thiện một ứng dụng C++ nhiều tệp."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "kiem-thu", "go-loi"]
objectives:
  - "Giải thích cách phân biệt lỗi compiler, linker và lỗi khi chạy."
  - "Vận dụng debugger, breakpoint và kiểm tra giá trị để tìm lỗi."
  - "Viết kiểm thử cho hàm và lớp, đồng thời chọn cách báo lỗi phù hợp."
  - "Tổng hợp STL, RAII và build nhiều tệp trong một ứng dụng nhỏ."
prerequisites:
  - "Tổ chức dự án, header và build hiện đại"
assessment: true
---

# Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn biến một chương trình đã biên dịch thành ứng dụng đáng tin cậy bằng kiểm thử, gỡ lỗi có phương pháp và xử lý lỗi rõ ràng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chương trình biên dịch thành công vẫn có thể tính sai, xử lý đầu vào xấu không đúng hoặc làm mất tài nguyên. Vì vậy, hoàn thiện ứng dụng cần nhiều hơn việc sửa cú pháp: ta cần quan sát hành vi, kiểm tra kết quả và quyết định cách biểu diễn lỗi. Bài này nối tiếp việc tổ chức dự án và build nhiều tệp, tập trung vào vòng lặp sửa lỗi và xác nhận hành vi. Cuối bài, các ý đó được ghép vào một ứng dụng nhỏ dùng STL và RAII.

## 2. Mục tiêu học tập

- [ ] Giải thích cách phân biệt lỗi compiler, linker và lỗi khi chạy.
- [ ] Vận dụng debugger, breakpoint và kiểm tra giá trị để tìm lỗi.
- [ ] Viết kiểm thử cho hàm và lớp, đồng thời chọn cách báo lỗi phù hợp.
- [ ] Tổng hợp STL, RAII và build nhiều tệp trong một ứng dụng nhỏ.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Tổ chức dự án, header và build hiện đại](./04-to-chuc-du-an-header-va-build-hien-dai.md). Cần nhớ rằng compiler dịch các tệp nguồn, còn linker kết hợp các phần đã dịch thành chương trình cuối. Cũng cần nhớ **RAII** (quản lý tài nguyên gắn với vòng đời đối tượng): đối tượng sở hữu tài nguyên sẽ tự giải phóng tài nguyên khi bị hủy.

## 4. Thử đoán trước

1. Một hàm được khai báo trong header nhưng thiếu định nghĩa có thể gây lỗi ở giai đoạn nào?
2. Nếu chương trình cho kết quả sai, điều gì hữu ích hơn: đổi nhiều dòng cùng lúc hay dừng tại một điểm và xem giá trị?
3. Khi đầu vào không hợp lệ, khi nào nên trả trạng thái lỗi và khi nào nên ném exception?

## 5. Kiến thức cốt lõi

### 5.1. Nhận diện lỗi theo giai đoạn

**Compiler** (trình biên dịch) kiểm tra từng đơn vị dịch, cú pháp, kiểu và tạo mã đối tượng. Lỗi thiếu dấu chấm phẩy, gọi hàm sai kiểu hoặc dùng tên chưa khai báo thường xuất hiện ở đây. Đọc thông báo đầu tiên có ý nghĩa thường hiệu quả hơn đọc dồn dập các lỗi dây chuyền phía sau.

**Linker** (trình liên kết) ghép các định nghĩa đã biên dịch. Nếu chương trình gọi `tinhTong` nhưng không có định nghĩa tương ứng được đưa vào build, linker có thể báo thiếu định nghĩa. Nếu có hai định nghĩa toàn cục trùng nhau, lỗi có thể là định nghĩa nhiều lần. Kiểm tra tên hàm, namespace, chữ ký và danh sách tệp build.

Lỗi khi chạy xảy ra sau khi chương trình đã build: truy cập ngoài phạm vi, chia cho không, hoặc logic sai. Chương trình cũng có thể chạy bình thường về hình thức nhưng trả kết quả không đúng; đó vẫn là lỗi cần kiểm thử.

| Dấu hiệu | Giai đoạn thường gặp | Việc nên kiểm tra |
|---|---|---|
| Sai cú pháp hoặc kiểu | Compiler | Dòng lỗi đầu, khai báo và kiểu |
| Thiếu hoặc trùng định nghĩa | Linker | Tệp nguồn, chữ ký, namespace |
| Crash hoặc kết quả sai | Runtime/logic | Đầu vào, trạng thái và luồng thực thi |

### 5.2. Debugger làm lộ trạng thái chương trình

**Debugger** (trình gỡ lỗi) cho phép chạy chương trình có kiểm soát, dừng tại điểm chọn và quan sát trạng thái. **Breakpoint** (điểm dừng) là vị trí yêu cầu chương trình tạm ngừng. Khi dừng, kiểm tra biến, tham số, phần tử container và call stack để biết chương trình đi đến đó bằng đường nào.

Một cách làm có trật tự là tái hiện lỗi với đầu vào nhỏ, đặt breakpoint gần nơi kết quả bắt đầu sai, bước qua từng câu lệnh và so sánh giá trị thực tế với điều bạn dự đoán. Sau đó sửa nguyên nhân và tái chạy cùng trường hợp. Debugger không tự xác định ý định đúng; người lập trình vẫn phải biết trạng thái nào hợp lý.

```cpp
int timViTri(const std::vector<int>& values, int target) {
    for (std::size_t i = 0; i < values.size(); ++i) {
        if (values[i] == target) {
            return static_cast<int>(i);
        }
    }
    return -1;
}
```

Nếu hàm trả về vị trí sai, đặt breakpoint trong vòng lặp và quan sát `i`, `values[i]` cùng `target`. Kiểm tra cả nhánh không tìm thấy. Cần thận trọng khi ép `size_t` sang `int` trong ứng dụng lớn; ví dụ này chỉ minh họa thao tác quan sát.

### 5.3. Kiểm thử hàm và lớp

**Kiểm thử** (testing) là kiểm tra có chủ đích rằng hành vi quan sát được phù hợp với yêu cầu. Với hàm thuần tính toán, kiểm tra đầu vào thông thường, biên và trường hợp không hợp lệ. Với lớp, kiểm tra bất biến và các thao tác công khai: sau khi thêm một mục, số lượng và nội dung có đúng không; sau khi xóa, trạng thái có còn hợp lệ không.

Một kiểm thử nhỏ có thể gọi hàm với dữ liệu đã biết, rồi so sánh kết quả kỳ vọng. Nên viết các kiểm thử độc lập để lỗi ở một trường hợp không che lấp trường hợp khác. Kiểm thử không chứng minh chương trình đúng với mọi đầu vào, nhưng giúp phát hiện hồi quy khi thay đổi mã.

**Regression test** (kiểm thử hồi quy) lưu lại một trường hợp từng gây lỗi. Sau khi sửa, chạy lại trường hợp ấy để chắc rằng lỗi không quay lại. Test nên kiểm tra hành vi công khai thay vì phụ thuộc chi tiết triển khai dễ thay đổi.

### 5.4. Chọn cách biểu diễn lỗi

**Error handling** (xử lý lỗi) bắt đầu từ câu hỏi: lỗi có phải kết quả bình thường mà bên gọi cần quyết định hay là tình huống bất thường khiến thao tác không thể tiếp tục theo luồng thông thường?

Giá trị trả về phù hợp khi thất bại là điều dự kiến và bên gọi có thể xử lý ngay. Ví dụ, tìm kiếm có thể trả `std::optional<std::size_t>`: có vị trí thì chứa giá trị, không có thì rỗng. Một kiểu kết quả giàu thông tin hơn có thể biểu diễn cả giá trị lẫn nguyên nhân lỗi. Exception phù hợp khi thao tác không thể hoàn tất và nhiều lớp bên trên có thể bắt lỗi tại nơi có đủ ngữ cảnh để phục hồi hoặc báo cho người dùng.

Không nên bỏ qua trạng thái lỗi. Cũng không nên dùng exception thay cho mọi nhánh thông thường như “không tìm thấy”, nếu đó là kết quả dự kiến trong giao diện hàm. Khi dùng exception, để RAII quản lý tài nguyên để quá trình tháo dỡ ngăn xếp vẫn giải phóng đối tượng đúng cách.

### 5.5. Vòng lặp hoàn thiện

```mermaid
flowchart LR
    A["Xác định yêu cầu"] --> B["Viết hoặc chạy kiểm thử"]
    B --> C["Tái hiện lỗi"]
    C --> D["Dừng và kiểm tra giá trị"]
    D --> E["Sửa nguyên nhân"]
    E --> F["Chạy lại kiểm thử"]
```

Mỗi vòng nên thay đổi một nguyên nhân có chủ đích. Build sạch giúp phát hiện thiếu tệp hoặc phụ thuộc build cũ; kiểm thử xác nhận hành vi; debugger hỗ trợ tìm trạng thái gây lỗi. Ba việc bổ trợ nhau, không thay thế nhau.

## 6. Giải thích chi tiết

### Từ thông báo đến nguyên nhân

Thông báo lỗi compiler đôi khi trỏ vào nơi hậu quả xuất hiện, không phải nơi bắt đầu sai. Chẳng hạn một dấu ngoặc thiếu ở phía trên có thể làm nhiều dòng sau bị phân tích sai. Đọc từ lỗi đầu tiên, xem đoạn mã lân cận, rồi sửa ít nhất có thể trước khi build lại. Nếu lỗi linker, tìm biểu tượng được nhắc đến và lần theo khai báo, định nghĩa và cấu hình build.

> [!TIP] Gỡ lỗi có hệ thống
> Ghi lại đầu vào tối thiểu tái hiện lỗi. Mỗi lần chạy lại cùng dữ liệu giúp bạn nhận biết liệu thay đổi có thực sự sửa nguyên nhân hay chỉ làm lỗi khó thấy hơn.

### Kiểm thử biên và tài nguyên

Nếu hàm nhận một vector, những trường hợp như vector rỗng, một phần tử, phần tử đầu/cuối hoặc giá trị không tồn tại thường làm lộ giả định sai. Với lớp sở hữu tài nguyên, kiểm thử hành vi công khai và để RAII đảm bảo dọn dẹp khi hàm kết thúc bình thường lẫn khi có exception. Tránh để một kiểm thử phụ thuộc thứ tự chạy của kiểm thử khác.

> [!WARNING] Đừng che lỗi
> Một khối `catch (...)` rỗng khiến chương trình tiếp tục mà không biết thao tác thất bại. Hãy bắt loại exception phù hợp, bổ sung ngữ cảnh hoặc chuyển lỗi lên nơi xử lý được; chỉ bỏ qua khi có lý do rõ ràng.

### Chọn trạng thái trả về hay exception

Giả sử hàm đọc cấu hình có thể gặp tệp không tồn tại. Nếu việc không có tệp là tình huống được hỗ trợ, một kết quả có trạng thái rõ ràng giúp bên gọi chọn cấu hình mặc định. Nếu dữ liệu bắt buộc bị hỏng và không thể tiếp tục, exception có thể đưa lỗi đến tầng ứng dụng để hiển thị thông báo. Dù chọn cách nào, hợp đồng hàm cần nói rõ bên gọi phải làm gì.

> [!NOTE] Kiểm thử có giới hạn
> Kiểm thử xác nhận những trường hợp bạn đã mô tả. Nó không thay thế review mã, kiểm tra compiler warning hoặc thử nghiệm với dữ liệu thực tế phù hợp.

## 7. Ví dụ minh họa

Giả sử một ứng dụng quản lý danh sách việc cần làm có hàm đánh dấu một mục hoàn tất. Ứng dụng dùng `std::vector<Task>` để lưu danh sách, lớp `TaskList` đóng gói thao tác, và đối tượng tự quản lý tài nguyên bằng RAII.

1. **Xác định hợp đồng.** Hàm `complete(id)` trả `true` nếu tìm thấy và cập nhật mục; trả `false` nếu mã không tồn tại. Không tìm thấy là trường hợp bình thường nên trạng thái trả về giúp bên gọi quyết định.
2. **Viết kiểm thử.** Tạo danh sách với một mục, gọi hàm bằng mã đó và xác nhận trạng thái hoàn tất. Gọi với mã khác và xác nhận `false`, đồng thời danh sách không thay đổi.
3. **Tái hiện lỗi.** Nếu kiểm thử trường hợp không tìm thấy làm thay đổi mục cuối, tạo lại danh sách nhỏ nhất và chạy kiểm thử đó riêng.
4. **Dùng debugger.** Đặt breakpoint tại vòng lặp tìm mã. Quan sát chỉ số, mã của mục hiện tại và điều kiện so sánh. Kiểm tra nhánh kết thúc vòng lặp khi không có mục phù hợp.
5. **Sửa và xác nhận.** Sửa điều kiện hoặc nhánh cập nhật, chạy lại cả kiểm thử thành công lẫn thất bại. Sau đó build toàn dự án để chắc mọi tệp nguồn được liên kết.

Lý do đi từ hợp đồng đến kiểm thử là vì “đúng” phải được định nghĩa trước khi quan sát. Kiểm thử thất bại cho biết trường hợp cần điều tra; debugger cho biết trạng thái nào dẫn tới kết quả đó.

## 8. Thực hành

Tự thiết kế hàm `removeTask` nhận danh sách mã công việc và một mã cần xóa. Hàm phải báo rõ nếu mã không tồn tại. Viết kiểm thử cho trường hợp xóa thành công, danh sách rỗng và mã không tồn tại. Nếu một kiểm thử thất bại, dùng debugger để kiểm tra chỉ số và kích thước vector.

- [ ] Viết hợp đồng hàm, chọn kiểu trả về và giải thích lựa chọn.
- [ ] Viết ít nhất ba trường hợp kiểm thử độc lập.
- [ ] Tạo tình huống lỗi có thể tái hiện và đặt breakpoint phù hợp.
- [ ] Tổ chức mã thành header, tệp triển khai và chương trình chính; build tất cả qua cấu hình dự án.
- [ ] Kiểm tra rằng đối tượng sở hữu tài nguyên được giải phóng tự động qua RAII.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách giải là dùng `std::vector<int>` và trả về `bool`. Duyệt tìm mã; nếu thấy, xóa bằng `erase` rồi trả `true`; nếu hết danh sách, trả `false`. Kiểm thử lần lượt danh sách có mã cần xóa, vector rỗng và danh sách không chứa mã. Với hai trường hợp sau, xác nhận kết quả là `false` và danh sách giữ nguyên. Có thể đặt breakpoint ngay trước `erase` để kiểm tra chỉ số tìm thấy và kích thước vector. Trong dự án nhiều tệp, khai báo hàm trong header, định nghĩa trong tệp nguồn tương ứng và thêm tệp đó vào cấu hình build.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lỗi compiler với lỗi linker** — compiler thường phản ánh cú pháp hoặc kiểu trong đơn vị dịch; linker thường báo thiếu hoặc trùng định nghĩa khi ghép chương trình.
- **Nhầm breakpoint với kiểm thử** — breakpoint giúp quan sát một lần chạy; kiểm thử tự xác nhận kết quả cho trường hợp đã định nghĩa.
- **Nhầm exception với trạng thái thông thường** — kết quả dự kiến như không tìm thấy thường nên biểu diễn qua giá trị trả về; tình huống không thể tiếp tục có thể phù hợp với exception.
- **Nhầm build thành công với ứng dụng đúng** — build chỉ chứng minh mã qua được bước dịch và liên kết; kiểm thử vẫn cần xác nhận hành vi.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích khác biệt giữa lỗi compiler, linker và lỗi logic bằng một ví dụ của riêng bạn.
2. Mô tả cách bạn dùng breakpoint để tìm ra thời điểm một giá trị bắt đầu sai.
3. Nêu một trường hợp nên trả trạng thái lỗi và một trường hợp nên dùng exception.
4. Giải thích vì sao kiểm thử hồi quy hữu ích sau khi sửa lỗi.

## 11. Câu hỏi ôn tập

### Câu 1

Một hàm được khai báo trong header, được gọi hợp lệ, nhưng tệp định nghĩa hàm không được đưa vào build. Lỗi thường xuất hiện ở đâu?

A. Compiler báo lỗi cú pháp ngay tại header  
B. Linker báo thiếu định nghĩa khi ghép chương trình  
C. Debugger tự tạo định nghĩa còn thiếu  
D. Chương trình luôn chạy và trả giá trị mặc định  

**Đáp án:** B. **Giải thích:** compiler có thể xử lý khai báo, nhưng linker cần định nghĩa để hoàn tất lời gọi.

### Câu 2

Breakpoint hữu ích nhất cho việc nào?

A. Tự động viết kiểm thử cho mọi nhánh  
B. Thay thế linker trong dự án nhiều tệp  
C. Tạm dừng chương trình để quan sát giá trị và luồng chạy  
D. Chứng minh chương trình đúng với mọi đầu vào  

**Đáp án:** C. **Giải thích:** breakpoint cho phép dừng tại vị trí chọn để kiểm tra trạng thái; nó không tự tạo test hay chứng minh tính đúng đắn tổng quát.

### Câu 3

Giả sử hàm tìm kiếm thường xuyên không tìm thấy mã và bên gọi cần hiển thị “không có mục”. Cách thiết kế nào thường rõ ràng?

A. Trả trạng thái hoặc kiểu tùy chọn biểu diễn không tìm thấy  
B. Ném exception cho mọi lần tìm không thành công  
C. Dừng chương trình ngay trong hàm tìm kiếm  
D. Trả một con trỏ không xác định  

**Đáp án:** A. **Giải thích:** không tìm thấy là kết quả bình thường trong tình huống này; trả trạng thái giúp bên gọi xử lý tường minh.

### Câu 4

Câu nào đúng về kiểm thử hồi quy? (chọn nhiều)

A. Chỉ cần chạy một lần trước khi sửa lỗi  
B. Lưu trường hợp từng gây lỗi để chạy lại sau thay đổi  
C. Có thể giúp phát hiện lỗi cũ xuất hiện trở lại  
D. Thay thế hoàn toàn việc đọc thông báo linker  

**Đáp án:** B, C. **Giải thích:** kiểm thử hồi quy tái sử dụng trường hợp lỗi đã biết để kiểm tra sau sửa đổi; nó không thay thế các công cụ chẩn đoán khác.

### Câu 5

Đúng hay sai: Một ứng dụng build thành công thì chắc chắn đã xử lý đúng mọi đầu vào người dùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** build thành công chỉ cho biết compiler và linker hoàn tất; hành vi vẫn cần kiểm thử và xem xét.

### Câu 6

Điều gì nên kiểm tra đầu tiên khi linker báo thiếu định nghĩa cho một hàm?

A. Màu giao diện chương trình  
B. Tệp chứa định nghĩa có được build và chữ ký có khớp không  
C. Giá trị của mọi biến cục bộ lúc chạy  
D. Tốc độ của vòng lặp chính  

**Đáp án:** B. **Giải thích:** lỗi thiếu định nghĩa thường liên quan tệp nguồn không được liên kết hoặc khai báo và định nghĩa không khớp.

### Câu 7

Vì sao nên để RAII quản lý tài nguyên khi có thể phát sinh exception?

**Đáp án:** Khi exception thoát khỏi hàm, các đối tượng cục bộ bị hủy theo vòng đời của chúng. Đối tượng RAII có thể tự giải phóng tài nguyên, giúp tránh rò rỉ trong đường thoát lỗi.

## 12. Tóm tắt kiến thức

- Lỗi compiler, linker và lỗi khi chạy thuộc các giai đoạn khác nhau; xác định đúng giai đoạn giúp chọn nơi điều tra.
- Debugger, breakpoint và việc quan sát giá trị hỗ trợ tìm trạng thái gây lỗi.
- Kiểm thử cho hàm và lớp nên bao gồm hành vi thông thường, biên và trường hợp thất bại.
- Giá trị trả về phù hợp với thất bại dự kiến; exception phù hợp khi thao tác không thể tiếp tục theo luồng thông thường.
- Ứng dụng hoàn thiện kết hợp STL, RAII, build nhiều tệp và kiểm thử hồi quy.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành
- C++ Core Guidelines
- C++ Reference: std::optional và ngoại lệ
- Software Testing: A Craftsman's Approach

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Tài nguyên, STL và build](./06-on-tap-tai-nguyen-stl-va-build.md) để hệ thống hóa quản lý tài nguyên, STL, template, build và kiểm thử trước khi kết thúc khóa.
