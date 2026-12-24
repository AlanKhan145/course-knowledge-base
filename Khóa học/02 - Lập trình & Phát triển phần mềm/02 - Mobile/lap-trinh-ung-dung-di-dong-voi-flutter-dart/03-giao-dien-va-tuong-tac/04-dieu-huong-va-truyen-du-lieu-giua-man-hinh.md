---
id: "flutter-dart--15"
title: "Điều hướng và truyền dữ liệu giữa màn hình"
description: "Giải thích và vận dụng Navigator, route, truyền tham số, nhận kết quả, luồng màn hình và deep link cơ bản."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "navigation", "deep-link"]
objectives:
  - "Giải thích vai trò của Navigator, route, push và pop trong luồng màn hình."
  - "So sánh cách khai báo route và cách tạo route trực tiếp khi điều hướng."
  - "Vận dụng truyền tham số sang màn hình mới và nhận kết quả khi quay lại."
  - "Liệt kê nguyên tắc giữ luồng điều hướng dễ kiểm soát và mô tả deep link nhập môn."
prerequisites:
  - "Chủ đề, Material và thành phần giao diện"
assessment: true
---

# Điều hướng và truyền dữ liệu giữa màn hình

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn mở, đóng màn hình và trao đổi dữ liệu theo một luồng rõ ràng. Điều hướng được tổ chức tốt giúp người dùng biết mình đang ở đâu và ứng dụng xử lý nút quay lại nhất quán.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ứng dụng thường có nhiều màn hình: danh sách, chi tiết, chỉnh sửa và xác nhận. Khi người dùng chạm một mục, ứng dụng cần mở đúng màn hình và có thể gửi dữ liệu của mục đó sang. Khi họ hoàn tất hoặc hủy thao tác, màn hình hiện tại đóng lại và đôi khi trả kết quả cho màn hình trước. Flutter cung cấp cơ chế điều hướng cơ bản qua Navigator và route. Bài này nối kiến thức về widget, bố cục và thành phần giao diện với các luồng sử dụng thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Navigator, route, push và pop trong luồng màn hình.
- [ ] So sánh cách khai báo route và cách tạo route trực tiếp khi điều hướng.
- [ ] Vận dụng truyền tham số sang màn hình mới và nhận kết quả khi quay lại.
- [ ] Liệt kê nguyên tắc giữ luồng điều hướng dễ kiểm soát và mô tả deep link nhập môn.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết widget là các khối cấu thành giao diện và một widget có thể chứa widget khác. Có thể ôn lại trong [Chủ đề, Material và thành phần giao diện](./03-chu-de-material-va-thanh-phan-giao-dien.md).

Hai ý cần nhớ: mỗi màn hình thường được biểu diễn bằng một widget; dữ liệu của đối tượng như mã và tên nên được mô hình hóa rõ ràng thay vì truyền qua nhiều biến rời rạc.

## 4. Thử đoán trước

1. Khi mở trang chi tiết từ danh sách, thao tác quay lại nên làm gì?
2. Nếu trang chọn màu đóng lại, trang gọi nó có thể nhận lại giá trị nào?
3. Một liên kết ngoài mở thẳng nội dung cụ thể cần ánh xạ tới phần nào của ứng dụng?

## 5. Kiến thức cốt lõi

### 5.1. Navigator và route

**Navigator** (bộ điều hướng) quản lý một ngăn xếp các màn hình. **Route** (tuyến màn hình) là một màn hình hoặc đích đến trong ngăn xếp đó, thường đi cùng hiệu ứng chuyển cảnh. Hãy hình dung các trang như những tấm thẻ xếp chồng: trang mới được đặt lên trên, và khi đóng trang đó, trang bên dưới lộ ra.

`Navigator.push` thêm route mới lên trên. `Navigator.pop` bỏ route hiện tại. Route đầu tiên thường là trang gốc; nếu không còn route nào phía trên, thao tác quay lại sẽ rời luồng hiện tại hoặc được hệ điều hành xử lý theo cấu hình ứng dụng.

```mermaid
flowchart TD
  A["Danh sách"] --> B["Mở chi tiết bằng push"]
  B --> C["Trang chi tiết"]
  C --> D["Quay lại bằng pop"]
  D --> A
```

`MaterialPageRoute` là lựa chọn thông dụng cho điều hướng kiểu Material. Nó nhận một hàm builder để tạo widget đích. Việc tạo route và đưa nó vào Navigator thường diễn ra sau một hành động, chẳng hạn người dùng chạm nút.

### 5.2. Hai cách xác định route

Có thể tạo route ngay tại nơi điều hướng, hoặc khai báo một số route có tên ở cấp ứng dụng rồi gọi bằng tên. Cách trực tiếp thường dễ đọc khi màn hình ít; route có tên gom các điểm đến quen thuộc về một nơi. Ứng dụng có yêu cầu luồng phức tạp hoặc deep link sâu có thể cần thiết kế điều hướng chuyên biệt hơn.

| Cách làm | Cách gọi | Phù hợp | Điểm cần để ý |
|---|---|---|---|
| Tạo route trực tiếp | `push(MaterialPageRoute(...))` | Luồng nhỏ, đích đến phụ thuộc dữ liệu hiện có | Builder có thể dài nếu lặp nhiều nơi |
| Route có tên | `pushNamed('/details')` | Một số đích đến cố định, dùng lại nhiều nơi | Cần định nghĩa tên và cách nhận đối số thống nhất |

Tên route chỉ là chuỗi để định danh, không tự chứa logic nghiệp vụ. Tránh rải chuỗi tùy ý khắp ứng dụng; một lỗi đánh máy có thể khiến không tìm được route.

### 5.3. Truyền tham số sang màn hình mới

Cách trực tiếp có thể truyền đối tượng vào constructor của màn hình. Ví dụ, trang chi tiết nhận một `Product` bắt buộc, nhờ đó nó không thể được tạo hợp lệ nếu thiếu sản phẩm. Với route có tên, có thể truyền đối số trong `arguments`, nhưng màn hình nhận cần kiểm tra kiểu và tính hợp lệ.

Ưu tiên truyền dữ liệu tối thiểu để màn hình đích làm việc. Truyền toàn bộ một đối tượng nhỏ là tiện; với dữ liệu lớn hoặc có thể thay đổi, có thể truyền mã định danh rồi để tầng dữ liệu tải nội dung. Cách thứ hai liên quan đến quản lý trạng thái và dữ liệu, sẽ được học ở module sau.

### 5.4. Trả kết quả về màn hình trước

Lệnh `push` trả về một `Future` có thể nhận giá trị được gửi lúc `pop`. Vì vậy, màn hình gọi có thể chờ kết quả mà không cần biến toàn cục. Ví dụ: trang danh sách mở trang chọn bộ lọc; trang chọn đóng lại với một giá trị bộ lọc. Nếu người dùng chỉ quay lại mà không chọn gì, kết quả có thể là `null`, nên phải xử lý trường hợp này.

### 5.5. Luồng màn hình và deep link

**Luồng màn hình** (navigation flow) là chuỗi điểm đến và hành động quay lại trong một tác vụ. Nên vẽ luồng trước khi viết: danh sách → chi tiết → chỉnh sửa → xác nhận. Xác định rõ thao tác nào thêm màn hình, thao tác nào thay thế màn hình, và khi hoàn tất người dùng sẽ quay về đâu.

**Deep link** (liên kết sâu) là liên kết đưa người dùng tới một nội dung cụ thể bên trong ứng dụng, chẳng hạn một sản phẩm có mã định danh. Ở mức nhập môn, hãy nghĩ theo ba bước: nhận đường dẫn, phân tích đường dẫn thành đích đến và tham số, rồi dựng màn hình phù hợp. Ứng dụng cũng cần có cách xử lý đường dẫn không hợp lệ hoặc nội dung không tồn tại. Việc cấu hình liên kết để hệ điều hành chuyển giao cho ứng dụng phụ thuộc nền tảng và cần xem xét riêng khi triển khai.

## 6. Giải thích chi tiết

Điều hướng không chỉ là hiệu ứng chuyển trang. Nó quyết định lịch sử thao tác và ý nghĩa của nút quay lại. `push` phù hợp khi người dùng tạm đi sâu hơn và cần trở lại màn hình cũ. Thay route hoặc xóa các route trước đó phù hợp với một số luồng kết thúc như hoàn tất đăng nhập, nhưng cần cân nhắc để nút quay lại không đưa người dùng về màn hình không còn hợp lý.

Với API trực tiếp, cấu trúc cơ bản có thể như sau:

```dart
Navigator.of(context).push(
  MaterialPageRoute<void>(
    builder: (context) => const HelpScreen(),
  ),
);
```

`context` cung cấp vị trí widget để tìm Navigator gần nhất. Builder tạo màn hình khi route được dựng. Nếu muốn nhận dữ liệu trả về, kiểu generic của route và lệnh push nên phản ánh kiểu kết quả, chẳng hạn `String?`.

> [!TIP] Chọn kiểu rõ
> Khai báo kiểu tham số và kết quả giúp trình biên dịch phát hiện nhiều lỗi sớm. Dùng đối tượng có tên trường rõ ràng thay cho một danh sách vị trí khó nhớ.

> [!WARNING] Kiểm tra context
> Không gọi điều hướng bằng một `BuildContext` đã không còn gắn với cây widget, ví dụ sau một tác vụ bất đồng bộ dài khiến widget bị tháo. Khi có `await`, kiểm tra `mounted` trước khi dùng context trong `State`.

Đừng để mọi widget tự quyết định toàn bộ chính sách điều hướng. Hành động giao diện có thể yêu cầu mở màn hình, còn quyết định về việc xóa lịch sử hay thay màn hình gốc nên được đặt ở nơi dễ theo dõi. Đặt tên route có quy ước, gom định nghĩa cần thiết và hạn chế điều hướng lồng chồng không chủ đích.

Deep link cũng là một đầu vào bên ngoài. Đường dẫn có thể thiếu mã, chứa mã sai định dạng hoặc trỏ tới nội dung đã bị xóa. Hãy xác thực tham số và chuẩn bị trạng thái không tìm thấy. Không xem dữ liệu từ đường dẫn là dữ liệu đáng tin cậy chỉ vì nó có vẻ đúng định dạng.

## 7. Ví dụ minh họa

Giả sử ứng dụng thư viện có trang danh sách sách. Người dùng mở một cuốn sách, rồi chọn một nhãn yêu thích trong màn hình phụ. Ta cần truyền sách sang trang chi tiết và trả nhãn về trang chi tiết.

Bước 1: trang chi tiết khai báo dữ liệu bắt buộc. Ví dụ minh họa: constructor nhận đối tượng `Book book`, và widget hiển thị tên sách từ `book.title`. Nhờ vậy, trang chi tiết không phải tự đoán người dùng đã chọn cuốn nào.

Bước 2: khi chạm sách, danh sách gọi `push` với route tạo `DetailScreen(book: book)`. Route mới nằm trên trang danh sách, nên nút quay lại đưa người dùng về đúng vị trí trước đó.

Bước 3: trang chi tiết gọi màn hình chọn nhãn và chờ kết quả:

```dart
final String? label = await Navigator.of(context).push<String>(
  MaterialPageRoute<String>(
    builder: (context) => const LabelPickerScreen(),
  ),
);

if (!mounted) return;
if (label != null) {
  setState(() {
    selectedLabel = label;
  });
}
```

Bước 4: màn hình chọn nhãn đóng bằng `Navigator.pop(context, 'Yêu thích')`. Giá trị này trở thành kết quả của `Future`. Nếu đóng mà không chọn, trang chi tiết giữ nhãn hiện tại vì `label` là `null`.

Lý do dùng `pop` trả kết quả là màn hình chọn chỉ chịu trách nhiệm chọn một giá trị; trang chi tiết mới là nơi quyết định cập nhật giao diện. Phân chia trách nhiệm như vậy giúp kiểm tra luồng dễ hơn.

## 8. Thực hành

Tự thiết kế luồng cho ứng dụng ghi chú: trang danh sách mở trang chỉnh sửa một ghi chú; trang chỉnh sửa trả về tiêu đề mới khi lưu và không trả kết quả khi hủy. Ghi lại route và kiểu dữ liệu ở mỗi bước.

- [ ] Vẽ luồng danh sách → chỉnh sửa → danh sách.
- [ ] Chọn dữ liệu cần truyền sang trang chỉnh sửa.
- [ ] Quy định kết quả khi lưu và khi hủy.
- [ ] Nêu hành vi mong muốn của nút quay lại ở từng màn hình.
- [ ] Viết đoạn mã Dart ngắn thể hiện push, nhận kết quả và pop.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trang danh sách gọi `push<String>` và truyền đối tượng ghi chú hoặc mã ghi chú cho `EditNoteScreen`. Khi lưu, trang chỉnh sửa gọi `Navigator.pop(context, newTitle)`; khi hủy, gọi `Navigator.pop(context)` để kết quả là `null`. Trang danh sách chỉ cập nhật tiêu đề nếu kết quả khác `null`. Nếu chỉnh sửa có nhiều trường, nên trả về một đối tượng kết quả có kiểu rõ ràng thay vì ghép chuỗi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm push với pop** — `push` mở route mới ở phía trên; `pop` đóng route hiện tại.
- **Nhầm tham số với kết quả** — tham số đi từ màn hình gọi sang màn hình mới; kết quả đi ngược về khi route được đóng.
- **Nhầm route có tên với URL deep link** — tên route nội bộ là định danh trong ứng dụng; deep link là đường dẫn có thể đến từ bên ngoài và cần được phân tích.
- **Nhầm đóng màn hình với xóa toàn bộ lịch sử** — `pop` chỉ bỏ route hiện tại; các thao tác thay thế hoặc xóa ngăn xếp ảnh hưởng nhiều route hơn.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả Navigator bằng một hình ảnh hoặc phép so sánh dễ nhớ.
2. Khi nào bạn dùng push, khi nào dùng pop?
3. Nêu một ví dụ dữ liệu đi sang màn hình mới và một ví dụ kết quả quay về.
4. Deep link cần được kiểm tra những gì trước khi mở nội dung?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Navigator, `push` thường thực hiện việc gì?

A. Thêm một route mới lên trên route hiện tại  
B. Xóa mọi route khỏi ngăn xếp  
C. Gửi dữ liệu về màn hình trước  
D. Tạo lại toàn bộ ứng dụng  

**Đáp án:** A. **Giải thích:** `push` đưa route mới lên đầu ngăn xếp; `pop` mới đóng route hiện tại.

### Câu 2

Khi tạo route trực tiếp bằng `MaterialPageRoute`, tham số nào cung cấp widget màn hình đích?

A. `settings`  
B. `builder`  
C. `maintainState`  
D. `fullscreenDialog`  

**Đáp án:** B. **Giải thích:** `builder` tạo widget được hiển thị cho route; các tham số còn lại không có vai trò đó.

### Câu 3

Một màn hình chọn màu cần trả màu đã chọn cho màn hình gọi. Cách phù hợp là gì?

A. Ghi màu vào một biến toàn cục bất kỳ  
B. Đóng route bằng `pop` và truyền màu làm kết quả  
C. Gọi `push` thêm màn hình danh sách  
D. Đổi tên route thành tên màu  

**Đáp án:** B. **Giải thích:** Giá trị truyền cùng `pop` trở thành kết quả của Future do `push` trả về; các lựa chọn khác không thiết lập luồng trả kết quả rõ ràng.

### Câu 4

Màn hình chi tiết nhận một đối tượng qua constructor. Nhận định nào đúng?

A. Đối tượng luôn tự cập nhật nếu dữ liệu gốc đổi  
B. Constructor có thể yêu cầu dữ liệu bắt buộc để tạo màn hình  
C. Dữ liệu constructor chỉ dùng được với route có tên  
D. Flutter sẽ tự lưu đối tượng vào thiết bị  

**Đáp án:** B. **Giải thích:** Tham số bắt buộc làm rõ đầu vào của màn hình; việc cập nhật và lưu trữ cần cơ chế riêng.

### Câu 5

Đâu là các thực hành tốt để giữ điều hướng dễ kiểm soát? (chọn nhiều)

A. Dùng quy ước đặt tên route nhất quán  
B. Để mọi widget tùy ý xóa ngăn xếp mà không ghi nhận luồng  
C. Xác định rõ hành vi nút quay lại trong từng tác vụ  
D. Kiểm tra kiểu và tính hợp lệ của tham số route  

**Đáp án:** A, C, D. **Giải thích:** Quy ước tên, luồng quay lại rõ và kiểm tra dữ liệu làm giảm lỗi; xóa ngăn xếp tùy ý khiến lịch sử khó dự đoán.

### Câu 6

Đúng hay sai: Deep link có thể đưa người dùng tới một nội dung cụ thể bên trong ứng dụng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Deep link ánh xạ đường dẫn bên ngoài tới màn hình hoặc nội dung nội bộ; vẫn cần xử lý tham số không hợp lệ.

### Câu 7

Tại sao kết quả trả về từ một màn hình chọn lựa thường được kiểm tra `null`?

**Đáp án:** Vì người dùng có thể đóng màn hình mà không chọn giá trị; khi đó màn hình gọi cần giữ trạng thái hiện có hoặc xử lý trường hợp hủy thay vì cập nhật bằng dữ liệu rỗng.

## 12. Tóm tắt kiến thức

- Navigator quản lý ngăn xếp route; `push` mở route và `pop` đóng route hiện tại.
- Route trực tiếp tiện cho luồng nhỏ; route có tên hữu ích khi có các đích đến cố định dùng lại.
- Có thể truyền dữ liệu vào màn hình mới qua constructor hoặc đối số route.
- `push` có thể chờ kết quả được gửi khi màn hình đích gọi `pop`.
- Deep link cần ánh xạ đường dẫn và kiểm tra tham số; luồng điều hướng nên có quy ước và hành vi quay lại rõ ràng.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Flutter navigation and routing
- Navigator class
- MaterialPageRoute class

## 14. Bài học tiếp theo

Tiếp tục với [Biểu mẫu và tương tác người dùng](./05-bieu-mau-va-tuong-tac-nguoi-dung.md) để xây dựng màn hình nhận dữ liệu nhập và xử lý hành động của người dùng.
