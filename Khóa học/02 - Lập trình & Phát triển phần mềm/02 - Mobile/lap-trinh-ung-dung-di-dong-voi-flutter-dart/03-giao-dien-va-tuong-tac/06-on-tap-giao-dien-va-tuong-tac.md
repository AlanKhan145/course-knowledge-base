---
id: "flutter-dart--17"
title: "Ôn tập: Giao diện và tương tác"
description: "Hệ thống hóa cách xây dựng giao diện Flutter và vận dụng kiến thức để xử lý bố cục, điều hướng, biểu mẫu cùng tương tác người dùng."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "giao-dien", "tuong-tac"]
objectives:
  - "Giải thích vai trò của widget, cây giao diện và trạng thái khi màn hình được dựng lại."
  - "So sánh các widget bố cục và chọn cách thích ứng phù hợp với kích thước màn hình."
  - "Mô tả luồng điều hướng, truyền kết quả và kiểm tra dữ liệu biểu mẫu."
  - "Vận dụng kiến thức để phân tích lỗi giao diện và đề xuất cách sửa."
prerequisites:
  - "Biểu mẫu và tương tác người dùng"
assessment: true
---

# Ôn tập: Giao diện và tương tác
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các kiến thức về widget, bố cục, chủ đề, điều hướng và biểu mẫu thành một quy trình xây dựng màn hình dễ hiểu. Nắm được các mối liên hệ ấy giúp bạn chọn đúng công cụ khi giao diện thay đổi theo dữ liệu, kích thước màn hình hoặc thao tác của người dùng.

## 1. Tổng quan

Module Giao diện và tương tác đi từ cấu trúc cơ bản của một màn hình đến những thao tác thực tế. Bạn đã học cách tạo cây widget, sắp xếp thành phần, giữ phong cách nhất quán, chuyển giữa các màn hình và nhận dữ liệu nhập vào.

Các chủ đề này thường xuất hiện cùng nhau. Một màn hình đăng nhập chẳng hạn có thể dùng `Column` để xếp trường nhập, `ThemeData` để đồng bộ màu và chữ, `Form` để kiểm tra dữ liệu, rồi điều hướng sang màn hình tiếp theo khi gửi thành công. Nếu chỉ nhớ tên API riêng lẻ, bạn dễ xây giao diện khó sửa hoặc không phù hợp màn hình nhỏ. Bài ôn tập giúp bạn nhìn cả luồng, phân biệt các khái niệm gần nhau và tự kiểm tra khả năng áp dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của widget, `BuildContext` và `Key` trong cây giao diện.
- [ ] Chọn widget bố cục, cuộn và thích ứng phù hợp với tình huống.
- [ ] Mô tả cách dùng chủ đề, điều hướng và biểu mẫu trong một luồng giao diện.
- [ ] Phân tích lựa chọn triển khai trong các câu hỏi trắc nghiệm và tự luận.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Widget, cây giao diện và vòng đời màn hình](./01-widget-cay-giao-dien-va-vong-doi-man-hinh.md) và [Bố cục và giao diện thích ứng](./02-bo-cuc-va-giao-dien-thich-ung.md). Tiếp đó xem [Chủ đề, Material và thành phần giao diện](./03-chu-de-material-va-thanh-phan-giao-dien.md), [Điều hướng và truyền dữ liệu giữa màn hình](./04-dieu-huong-va-truyen-du-lieu-giua-man-hinh.md) cùng [Biểu mẫu và tương tác người dùng](./05-bieu-mau-va-tuong-tac-nguoi-dung.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Widget và trạng thái"] --> B["Bố cục thích ứng"]
  B --> C["Chủ đề và thành phần"]
  C --> D["Điều hướng"]
  D --> E["Biểu mẫu và tương tác"]
  E --> A
```

Widget tạo nên từng phần của màn hình; trạng thái quyết định phần nào cần cập nhật khi dữ liệu thay đổi. Bố cục sắp xếp các widget trong không gian có giới hạn và cần thích ứng với thiết bị. Chủ đề giúp các thành phần có diện mạo thống nhất. Điều hướng quản lý màn hình hiện tại và dữ liệu trao đổi giữa các màn hình. Biểu mẫu nhận dữ liệu, báo lỗi phù hợp và chỉ tiếp tục luồng khi dữ liệu hợp lệ.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Widget** (thành phần giao diện) | Đơn vị mô tả một phần giao diện hoặc cách bố trí giao diện trong Flutter. | `Text` hiển thị chữ; `Padding` thêm khoảng đệm. |
| **Widget tree** (cây widget) | Cấu trúc cha con gồm các widget tạo nên giao diện. | Một `Column` chứa tiêu đề và nút. |
| **StatelessWidget** (widget không giữ trạng thái nội bộ) | Widget mô tả giao diện dựa trên cấu hình nhận được, không có đối tượng `State` có thể thay đổi của riêng nó. | Nhãn tiêu đề cố định. |
| **StatefulWidget** (widget có trạng thái) | Widget đi cùng một đối tượng `State` để lưu dữ liệu thay đổi trong thời gian tồn tại của widget. | Nút bật tắt một lựa chọn. |
| **BuildContext** (ngữ cảnh xây dựng) | Tham chiếu vị trí của widget trong cây; dùng để truy cập một số thông tin và dịch vụ ở phía trên cây. | Tìm chủ đề qua `Theme.of(context)`. |
| **Key** (khóa định danh) | Giá trị giúp Flutter nhận diện widget giữa các lần dựng, hữu ích khi danh sách hoặc cấu trúc thay đổi. | `ValueKey(item.id)` cho phần tử danh sách. |
| **State lifecycle** (vòng đời trạng thái) | Các giai đoạn từ khi tạo, cập nhật đến khi loại bỏ đối tượng `State`. | `initState` khởi tạo; `dispose` giải phóng controller. |
| **Reusable widget** (widget tái sử dụng) | Widget được tách thành thành phần có thể dùng ở nhiều nơi. | Một widget nút hành động dùng chung kiểu. |
| **Responsive layout** (bố cục thích ứng) | Bố cục điều chỉnh theo không gian khả dụng hoặc kích thước màn hình. | Đổi từ xếp dọc sang chia hai vùng khi đủ rộng. |
| **SafeArea** (vùng an toàn) | Widget chèn khoảng trống để nội dung tránh các vùng bị hệ thống che như tai thỏ hoặc thanh trạng thái. | Bọc nội dung trang bằng `SafeArea`. |
| **MediaQuery** (thông tin môi trường hiển thị) | Cung cấp thông tin về môi trường như kích thước màn hình và hướng hiển thị. | Đọc chiều rộng để chọn cách bố trí. |
| **Expanded** (mở rộng phần tử) | Widget trong `Row` hoặc `Column` cho con nhận phần không gian còn lại theo trục chính. | Cho ô nhập chiếm phần rộng còn dư trong hàng. |
| **ListView** (danh sách cuộn) | Widget trình bày các phần tử theo danh sách có thể cuộn. | Danh sách tùy chọn dài trên màn hình nhỏ. |
| **ThemeData** (dữ liệu chủ đề) | Tập hợp cấu hình phong cách như màu sắc và kiểu chữ dùng trong ứng dụng Material. | Đặt màu chủ đạo dùng chung cho nút. |
| **Route** (tuyến màn hình) | Một màn hình hoặc điểm đến trong luồng điều hướng. | Trang chi tiết là một route. |
| **Navigator** (bộ điều hướng) | Thành phần quản lý các route theo dạng ngăn xếp và hỗ trợ chuyển tới hoặc quay lại. | `push` mở trang; `pop` quay lại. |
| **Deep link** (liên kết sâu) | Liên kết có thể đưa người dùng trực tiếp đến nội dung hoặc màn hình cụ thể trong ứng dụng. | Mở mục chi tiết từ một liên kết bên ngoài. |
| **TextField** (ô nhập văn bản) | Thành phần nhận văn bản người dùng nhập. | Ô nhập tên tài khoản. |
| **TextEditingController** (bộ điều khiển văn bản) | Đọc, đặt hoặc theo dõi nội dung của một ô nhập văn bản. | Lấy nội dung khi gửi biểu mẫu. |
| **Form** (biểu mẫu) | Widget gom các trường và hỗ trợ kiểm tra chúng như một nhóm. | Gọi `validate()` trước khi gửi. |
| **Validator** (hàm kiểm tra dữ liệu) | Hàm kiểm tra giá trị và thường trả thông báo lỗi nếu giá trị không hợp lệ. | Báo lỗi khi trường bắt buộc bị bỏ trống. |
| **Focus** (tiêu điểm nhập liệu) | Trạng thái cho biết thành phần nào đang nhận thao tác bàn phím. | Chuyển focus từ tên sang mật khẩu. |
| **Checkbox** (ô chọn) | Thành phần thể hiện lựa chọn bật hoặc tắt. | Chọn đồng ý điều khoản. |

## 6. Ví dụ minh họa

**Câu 3** kiểm tra cách dùng `Expanded` trong `Row`. Khi hàng có chiều rộng giới hạn, các con không tự động được phép tràn ra ngoài; `Expanded` yêu cầu một con nhận phần không gian còn lại theo trục ngang. `Padding` chỉ thêm khoảng đệm, còn `Stack` xếp chồng nội dung, nên hai phương án đó không giải quyết việc chia phần dư.

**Câu 6** liên quan đến nút quay lại. Nếu trang danh sách mở trang chi tiết bằng `Navigator.push`, thì `Navigator.pop` loại trang hiện tại khỏi ngăn xếp và quay lại trang trước. `push` sẽ thêm một route khác; `ThemeData` và `Form` không quản lý ngăn xếp điều hướng.

**Câu 10** xét dữ liệu biểu mẫu. Cần kiểm tra dữ liệu trước khi xử lý gửi; controller có thể đọc văn bản, còn validator phát hiện giá trị sai và cung cấp lỗi. Chỉ đổi màu nút không chứng minh dữ liệu hợp lệ, và `TextField` đơn lẻ không tự tạo quy trình kiểm tra toàn bộ biểu mẫu.

## 7. Những lỗi thường gặp

- **`StatelessWidget` và `StatefulWidget`:** chọn `StatefulWidget` khi chính thành phần cần giữ dữ liệu thay đổi và cập nhật giao diện. Không cần trạng thái nội bộ thì widget không trạng thái đơn giản hơn. Trạng thái ứng dụng rộng hơn và cách tổ chức nó sẽ được học ở module kế tiếp.
- **Widget và đối tượng trạng thái:** `StatefulWidget` là cấu hình widget; đối tượng `State` giữ dữ liệu thay đổi qua các lần dựng. Đừng xem hai thứ là một đối tượng.
- **`Row`/`Column` và `ListView`:** hàng và cột bố trí theo trục ngang/dọc; danh sách dài cần cuộn nên thường dùng `ListView`. Một cột dài không tự trở thành vùng cuộn.
- **`Expanded` và `Padding`:** `Expanded` phân phối không gian còn lại trong bố cục cha phù hợp; `Padding` tạo khoảng cách quanh con.
- **`SafeArea` và `MediaQuery`:** `SafeArea` giúp tránh vùng hệ thống che; `MediaQuery` cung cấp thông tin môi trường để ứng dụng quyết định cách bố trí. Đọc kích thước không tự làm giao diện thích ứng.
- **`push` và `pop`:** `push` thêm màn hình vào luồng điều hướng; `pop` rời màn hình hiện tại và có thể trả kết quả về màn hình trước.
- **Controller và validator:** controller giúp đọc hoặc điều khiển văn bản; validator kiểm tra giá trị và báo lỗi. Chúng có vai trò khác nhau.
- **Chủ đề và thành phần:** `ThemeData` cung cấp quy tắc dùng chung; widget như nút hoặc chữ là thành phần áp dụng các quy tắc ấy. Tránh đặt phong cách rời rạc khiến màn hình thiếu nhất quán.

## 8. Câu hỏi ôn tập

### Câu 1

Thành phần nào phù hợp hơn cho nhãn tiêu đề chỉ nhận cấu hình và không cần giữ trạng thái nội bộ có thể thay đổi?

A. `StatelessWidget`  
B. `StatefulWidget`  
C. `Navigator`  
D. `TextEditingController`  

**Đáp án:** A. **Giải thích:** `StatelessWidget` phù hợp với giao diện không cần trạng thái nội bộ thay đổi. `StatefulWidget` có đối tượng `State`; `Navigator` quản lý route; controller làm việc với văn bản nhập.

### Câu 2

Trong một `Row` có ô nhập cần chiếm phần chiều rộng còn lại, lựa chọn nào phù hợp nhất?

A. Đặt ô nhập trong `SafeArea` để chia không gian ngang.  
B. Bọc ô nhập bằng `Expanded` để nhận phần còn lại.  
C. Dùng `ThemeData` để tự co giãn ô nhập.  
D. Thay toàn bộ hàng bằng `Navigator`.  

**Đáp án:** B. **Giải thích:** `Expanded` phân phối không gian còn lại cho con trong `Row` hoặc `Column`. `SafeArea` tránh vùng hệ thống che, chủ đề lo phong cách, còn `Navigator` quản lý điều hướng.

### Câu 3

Một màn hình có nội dung dài hơn chiều cao thiết bị. Widget nào thường phù hợp để trình bày danh sách có thể cuộn?

A. `Stack`  
B. `Padding`  
C. `ListView`  
D. `ThemeData`  

**Đáp án:** C. **Giải thích:** `ListView` trình bày danh sách cuộn. `Stack` chồng các con, `Padding` thêm khoảng đệm và `ThemeData` cấu hình phong cách.

### Câu 4

`BuildContext` giúp ích trực tiếp thế nào khi dựng giao diện Flutter?

A. Lưu toàn bộ nội dung của mọi ô nhập trong ứng dụng.  
B. Đảm bảo mọi route luôn tồn tại sau khi đóng màn hình.  
C. Tự chọn bố cục tốt nhất cho mọi kích thước thiết bị.  
D. Cho biết vị trí widget trong cây để truy cập thông tin phù hợp phía trên.  

**Đáp án:** D. **Giải thích:** `BuildContext` gắn với vị trí widget trong cây và cho phép truy cập một số đối tượng tổ tiên, chẳng hạn chủ đề. Nó không thay controller, không giữ route và không tự thiết kế bố cục.

### Câu 5

Đúng hay sai: `SafeArea` và `MediaQuery` có cùng nhiệm vụ; cả hai đều tự chọn bố cục phù hợp mà không cần quyết định nào khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `SafeArea` chèn khoảng an toàn quanh nội dung; `MediaQuery` cung cấp thông tin môi trường. Nhà phát triển vẫn cần dùng thông tin đó để chọn bố cục.

### Câu 6

Giả sử người dùng đang ở trang chi tiết được mở từ trang danh sách. Thao tác nào thường đưa họ trở lại trang danh sách?

A. Gọi `Navigator.pop` để bỏ route hiện tại.  
B. Gọi `Navigator.push` để thêm route chi tiết lần nữa.  
C. Gọi `TextEditingController.dispose` để xóa trang.  
D. Gọi `ThemeData` để đóng màn hình.  

**Đáp án:** A. **Giải thích:** `pop` loại route trên cùng khỏi ngăn xếp điều hướng, thường đưa người dùng về màn hình trước. `push` thêm route; controller và chủ đề không đóng màn hình.

### Câu 7

Trong một biểu mẫu, lựa chọn nào mô tả đúng vai trò của controller và validator? (chọn nhiều)

A. `TextEditingController` có thể cung cấp nội dung đang nhập.  
B. `validator` thường trả thông báo khi giá trị không hợp lệ.  
C. `ThemeData` thay thế việc kiểm tra trường bắt buộc.  
D. `Navigator` tự sửa nội dung văn bản sai.  

**Đáp án:** A, B. **Giải thích:** Controller hỗ trợ đọc hoặc điều khiển văn bản; validator kiểm tra giá trị. Chủ đề và điều hướng không đảm nhiệm việc xác thực dữ liệu.

### Câu 8

Giả sử một màn hình cần có khoảng tránh tai thỏ, nhưng cũng muốn đổi từ bố cục dọc sang hai vùng khi có đủ chiều rộng. Cách kết hợp nào hợp lý?

A. Chỉ dùng `ThemeData`, vì chủ đề biết chiều rộng và vùng hệ thống.  
B. Dùng `SafeArea` để tránh vùng che và đọc `MediaQuery` để quyết định bố cục.  
C. Dùng `Navigator` để tự đổi `Column` thành `Row`.  
D. Dùng `TextEditingController` để đo vùng hiển thị.  

**Đáp án:** B. **Giải thích:** `SafeArea` xử lý phần không gian bị hệ thống chiếm; `MediaQuery` cung cấp kích thước để mã quyết định cách sắp xếp. Các thành phần còn lại không có vai trò này.

### Câu 9

Đúng hay sai: `Key` có thể giúp Flutter nhận diện widget khi các phần tử trong danh sách đổi vị trí hoặc cấu trúc thay đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa định danh hỗ trợ Flutter ghép widget với phần tử tương ứng qua các lần dựng, đặc biệt hữu ích trong danh sách động. Nó không thay thế dữ liệu hay bố cục.

### Câu 10

Giả sử biểu mẫu có trường email và nút gửi. Trước khi xử lý gửi dữ liệu, bước nào phù hợp nhất?

A. Chỉ đổi màu nút để người dùng biết đã nhấn.  
B. Mở một route mới trước khi xem giá trị nhập.  
C. Chạy kiểm tra của `Form` và chỉ tiếp tục nếu dữ liệu hợp lệ.  
D. Xóa controller để mọi dữ liệu được xem là hợp lệ.  

**Đáp án:** C. **Giải thích:** Form và validator cho phép kiểm tra dữ liệu, hiển thị lỗi và ngăn luồng gửi tiếp tục với dữ liệu không hợp lệ. Đổi màu không xác thực; điều hướng và xóa controller không thay thế kiểm tra.

### Câu 11

Đúng hay sai: Tách một phần giao diện thành widget tái sử dụng có thể giúp dùng lại thành phần và tổ chức mã rõ hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Widget được tách hợp lý có thể dùng ở nhiều vị trí và làm cây giao diện dễ đọc, dễ bảo trì hơn. Việc tách nên theo trách nhiệm rõ ràng, không cần biến mọi dòng mã thành widget riêng.

### Câu 12

Giải thích ngắn cách `ThemeData` hỗ trợ giao diện nhất quán và hỗ trợ chế độ sáng tối.

**Đáp án:** Có thể cấu hình màu sắc, kiểu chữ và các quy tắc thành phần dùng chung trong `ThemeData`, rồi cung cấp chủ đề phù hợp cho chế độ sáng hoặc tối để các màn hình áp dụng nhất quán.

### Câu 13

Nêu một lý do cần gọi `dispose` cho `TextEditingController` khi đối tượng sở hữu nó không còn dùng nữa.

**Đáp án:** Controller là đối tượng được tạo và quản lý trong vòng đời widget. Gọi `dispose` khi widget kết thúc giúp giải phóng tài nguyên liên quan và tránh giữ đối tượng lâu hơn cần thiết.

### Câu 14

Giải thích ngắn deep link khác gì với việc người dùng mở màn hình bằng thao tác điều hướng thông thường bên trong ứng dụng.

**Đáp án:** Deep link là liên kết có thể đưa người dùng trực tiếp đến nội dung hoặc màn hình cụ thể, kể cả khi bắt đầu từ bên ngoài ứng dụng. Điều hướng thông thường thường bắt đầu từ một thao tác trên màn hình đang mở và cần được thiết kế để luồng route dễ kiểm soát.

## 9. Tóm tắt kiến thức

- Widget tạo giao diện theo cấu trúc cây; trạng thái quyết định dữ liệu thay đổi nào cần phản ánh lên màn hình.
- `BuildContext` gắn widget với vị trí trong cây; `Key` giúp nhận diện widget khi cấu trúc thay đổi.
- Chọn `Row`, `Column`, `Stack`, `Expanded` và `ListView` theo cách cần sắp xếp và cuộn nội dung.
- Kết hợp `SafeArea` với thông tin từ `MediaQuery` để giao diện phù hợp vùng hiển thị và kích thước màn hình.
- Dùng `ThemeData` và thành phần Material để giữ phong cách nhất quán, kể cả khi hỗ trợ sáng tối.
- `Navigator` quản lý route; `push` mở màn hình, `pop` quay lại và có thể trả kết quả.
- `Form`, controller và validator đảm nhận các phần khác nhau của việc nhập, đọc và kiểm tra dữ liệu.

## 10. Bài học tiếp theo

Tiếp theo, học [Quản lý trạng thái trong ứng dụng](../04-trang-thai-va-du-lieu/01-quan-ly-trang-thai-trong-ung-dung.md) để tổ chức dữ liệu thay đổi và cập nhật giao diện có chủ đích.
