---
id: "flutter-dart--13"
title: "Bố cục và giao diện thích ứng"
description: "Bạn sẽ phối hợp widget bố cục để xây dựng màn hình Flutter dễ đọc, cuộn được và thích ứng với nhiều kích thước thiết bị."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "layout", "responsive-design"]
objectives:
  - "Giải thích vai trò của các widget bố cục thường dùng trong Flutter."
  - "So sánh bố cục ngang, dọc, chồng lớp và bố cục có thể cuộn."
  - "Vận dụng SafeArea, MediaQuery và ràng buộc kích thước để hỗ trợ nhiều màn hình."
  - "Nhận diện và sửa các lỗi tràn, cuộn và căn chỉnh phổ biến."
prerequisites:
  - "Widget, cây giao diện và vòng đời màn hình"
assessment: true
---

# Bố cục và giao diện thích ứng
> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn tổ chức widget thành bố cục rõ ràng và điều chỉnh giao diện theo không gian thực tế. Đây là nền tảng để màn hình Flutter hoạt động tốt trên điện thoại, máy tính bảng và cửa sổ có kích thước khác nhau.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một màn hình Flutter là cây widget, nhưng cây đó cần được sắp xếp để nội dung vừa không gian và phục vụ thao tác của người dùng. Widget bố cục quyết định hướng, khoảng cách, cách chia phần và khả năng cuộn. Kích thước thiết bị không cố định: cùng một màn hình có thể chạy ở điện thoại dọc, máy tính bảng hoặc cửa sổ web. Bài này nằm sau phần widget và vòng đời màn hình, tập trung vào cách bố trí giao diện thích ứng.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của các widget bố cục thường dùng trong Flutter.
- [ ] So sánh bố cục ngang, dọc, chồng lớp và bố cục có thể cuộn.
- [ ] Vận dụng SafeArea, MediaQuery và ràng buộc kích thước để hỗ trợ nhiều màn hình.
- [ ] Nhận diện và sửa các lỗi tràn, cuộn và căn chỉnh phổ biến.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Widget, cây giao diện và vòng đời màn hình](./01-widget-cay-giao-dien-va-vong-doi-man-hinh.md). Bạn nên nhớ widget cha truyền ràng buộc kích thước xuống widget con, còn widget con chọn kích thước phù hợp rồi báo lại cho cha. Cây widget có thể lồng nhiều lớp, vì vậy một widget bố cục thường đóng vai trò cha của các widget nội dung.

## 4. Thử đoán trước
1. Vì sao một `Column` có nhiều nội dung có thể bị tràn khi màn hình thấp?
2. Khi nào nên dùng `Expanded` thay vì đặt chiều rộng cố định?
3. Giao diện trên máy tính bảng có nhất thiết phải phóng to mọi thành phần của giao diện điện thoại không?

## 5. Kiến thức cốt lõi

### 5.1. Bố cục ngang, dọc và chồng lớp
**Row** (hàng) sắp các con theo chiều ngang; **Column** (cột) sắp theo chiều dọc. Cả hai cung cấp cách căn chỉnh trục chính và trục chéo. Với `Row`, trục chính là ngang; với `Column`, trục chính là dọc. `mainAxisAlignment` điều khiển khoảng phân bố theo trục chính, còn `crossAxisAlignment` điều khiển căn theo trục còn lại.

**Stack** (chồng lớp) đặt các con lên cùng vùng, phù hợp khi cần phủ nhãn lên ảnh hoặc đặt nút nổi trên nội dung. Có thể dùng `Positioned` để neo một con vào cạnh của vùng Stack. Tránh dùng Stack cho bố cục tuyến tính thông thường vì các con có thể che nhau.

### 5.2. Hộp, khoảng đệm và phần không gian linh hoạt
**Container** (hộp chứa) có thể nhận kích thước, màu, viền, lề và trang trí. **Padding** (vùng đệm) thêm khoảng trống bên trong quanh con. Nếu chỉ cần khoảng đệm, dùng `Padding` thường diễn đạt ý định rõ hơn. `Container` không tự làm nội dung thích ứng; vẫn cần quản lý ràng buộc và kích thước.

**Expanded** (mở rộng) yêu cầu con trong `Row`, `Column` hoặc `Flex` dùng phần không gian còn lại theo trục chính. Ví dụ, đặt ô tìm kiếm trong `Expanded` cho phép nó co giãn giữa biểu tượng và nút. Không đặt `Expanded` tùy tiện ngoài ngữ cảnh Flex.

### 5.3. Danh sách và cuộn
**ListView** (danh sách cuộn) hiển thị các phần tử theo một trục và cho phép cuộn khi nội dung vượt vùng nhìn. Danh sách dài nên dùng dạng tạo phần tử theo nhu cầu như `ListView.builder`, thay vì dựng sẵn mọi hàng. Một `ListView` lồng trong `Column` thường cần giới hạn chiều cao hoặc bọc bằng `Expanded`, nếu không nó không biết mình được phép chiếm bao nhiêu không gian.

### 5.4. Vùng an toàn và thông tin màn hình
**SafeArea** (vùng an toàn) thêm phần đệm để nội dung tránh vùng bị che bởi tai thỏ, thanh trạng thái hoặc khu vực hệ thống. **MediaQuery** (truy vấn thông tin môi trường hiển thị) cho phép đọc kích thước, phần đệm và các đặc tính môi trường hiện tại. Dùng kích thước MediaQuery làm dữ liệu đầu vào cho quyết định bố cục, nhưng tránh rải các con số cố định khắp cây widget.

### 5.5. Chọn bố cục theo bề rộng
**Responsive layout** (bố cục thích ứng) sắp xếp lại nội dung theo không gian khả dụng. Trên màn hình hẹp, nội dung có thể xếp thành một cột; khi đủ rộng, có thể đặt danh sách bên cạnh vùng chi tiết. Điểm chuyển bố cục nên dựa trên lúc nội dung bắt đầu chật, không phải chỉ dựa vào tên thiết bị.

| Công cụ | Cách sắp xếp | Dùng khi |
|---|---|---|
| `Row` | Các con nằm ngang | Thanh hành động hoặc hàng thông tin |
| `Column` | Các con nằm dọc | Biểu mẫu hoặc nội dung một cột |
| `Stack` | Các con chồng lên nhau | Nhãn phủ lên ảnh |
| `Expanded` | Chia phần không gian còn lại | Một vùng cần co giãn trong hàng hoặc cột |
| `ListView` | Danh sách có thể cuộn | Nội dung dài hơn vùng nhìn |

```mermaid
flowchart TD
A["Ràng buộc từ màn hình"] --> B["Đọc không gian khả dụng"]
B --> C["Chọn bố cục hẹp hoặc rộng"]
C --> D["Sắp xếp Row, Column hoặc Stack"]
D --> E["Cuộn nội dung khi cần"]
```

## 6. Giải thích chi tiết
Flutter bố trí widget theo ràng buộc. Widget cha đưa ra giới hạn, widget con chọn kích thước trong giới hạn đó, rồi cha định vị con. Vì vậy lỗi bố cục thường không nằm ở một con số đơn lẻ mà ở mối quan hệ giữa các widget. `Expanded` giải quyết việc chia không gian còn lại trong Flex, còn `ListView` tự cuộn nội dung theo trục của nó.

`SafeArea` xử lý vùng bị hệ điều hành che, nhưng không tự làm giao diện phù hợp với màn hình rộng. `MediaQuery` cho biết môi trường, còn bạn quyết định nên đổi bố cục hay giữ nguyên. Bố cục thích ứng ưu tiên khả năng đọc và thao tác: mở rộng khoảng trống hoặc thêm cột chỉ khi nội dung vẫn dễ theo dõi.

> [!TIP] Bắt đầu từ nội dung
> Trước khi thêm ràng buộc, hãy xác định nội dung nào cần co giãn, nội dung nào có kích thước tự nhiên và vùng nào cần cuộn. Cấu trúc sẽ dễ hiểu hơn khi mỗi widget giải quyết một việc.

> [!WARNING] Tránh tràn
> `Column` không cuộn. Nếu tổng chiều cao các con vượt giới hạn, Flutter có thể báo tràn. Với nội dung dài, chọn `ListView` hoặc cấu trúc cuộn phù hợp; đừng chỉ thu nhỏ chữ để che triệu chứng.

> [!NOTE] Ngưỡng bố cục
> Không có một ngưỡng bề rộng phù hợp cho mọi ứng dụng. Chọn ngưỡng sau khi quan sát lúc nội dung không còn đủ chỗ, rồi kiểm tra trên các kích thước khác nhau.

## 7. Ví dụ minh họa
Giả sử bạn làm màn hình danh sách ghi chú gồm tiêu đề, thanh tìm kiếm và các hàng ghi chú. Trên điện thoại, mọi phần nên nằm trong một cột; danh sách cần cuộn nếu dài.

1. Bọc nội dung trong `SafeArea` để tránh vùng hệ thống.
2. Dùng `Column` cho tiêu đề, thanh tìm kiếm và vùng danh sách.
3. Bọc thanh tìm kiếm bằng `Padding` để tạo khoảng cách với cạnh màn hình.
4. Đặt `ListView.builder` trong `Expanded` để danh sách chiếm phần chiều cao còn lại và cuộn được.
5. Khi màn hình đủ rộng, dùng `LayoutBuilder` để chọn bố cục hai vùng; giữ danh sách ở một bên và vùng chi tiết ở bên kia. `LayoutBuilder` cung cấp ràng buộc của vùng cha, hữu ích khi quyết định cần dựa trên không gian thực tế của vùng đó.

```dart
SafeArea(
  child: Column(
    children: [
      Padding(
        padding: const EdgeInsets.all(16),
        child: TextField(),
      ),
      Expanded(
        child: ListView.builder(
          itemCount: notes.length,
          itemBuilder: (context, index) =>
              ListTile(title: Text(notes[index].title)),
        ),
      ),
    ],
  ),
)
```

`notes` ở đây là danh sách dữ liệu ghi chú đã được tạo ở phần khác. `Expanded` giúp danh sách nhận chiều cao còn lại; nếu bỏ nó, `ListView` trong `Column` có thể gặp ràng buộc chiều cao không xác định.

## 8. Thực hành
Tự phác thảo màn hình danh sách sản phẩm có tiêu đề, hàng lọc và danh sách cuộn. Thêm cách bố trí khi vùng hiển thị rộng hơn để danh sách và chi tiết có thể đứng cạnh nhau.

- [ ] Chọn `SafeArea` và giải thích vị trí đặt nó.
- [ ] Dùng `Column`, `Padding` và `Expanded` đúng vai trò.
- [ ] Chọn `ListView` cho phần nội dung dài.
- [ ] Nêu điều kiện đổi từ bố cục hẹp sang bố cục rộng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bọc màn hình bằng `SafeArea`. Trong bố cục hẹp, dùng `Column` với tiêu đề, hàng lọc và `Expanded(child: ListView.builder(...))`. Với bố cục rộng, dùng `LayoutBuilder` để kiểm tra bề rộng khả dụng; khi có đủ chỗ, đặt danh sách và vùng chi tiết trong `Row`, mỗi vùng có kích thước hợp lý. `Padding` tạo khoảng cách quanh nội dung, còn `Expanded` giúp phần danh sách lấp đầy vùng còn lại và cuộn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm `Padding` với lề ngoài** — `Padding` tạo khoảng trống quanh con ở phía trong vùng bố trí; muốn đẩy widget khỏi widget khác, xem xét `Margin` trong `Container` hoặc bố cục cha.
- **Nhầm `Expanded` với kích thước cố định** — `Expanded` chia phần còn lại theo ràng buộc, không đảm bảo một số pixel cụ thể.
- **Nhầm `SafeArea` với bố cục thích ứng** — SafeArea tránh vùng hệ thống, không tự đổi một cột thành hai cột.
- **Nhầm `Column` với danh sách cuộn** — Column xếp nội dung nhưng không cuộn; ListView hỗ trợ cuộn.

## 10. Giải thích bằng lời của bạn
1. Mô tả khác biệt giữa `Row` và `Column` bằng một ví dụ màn hình.
2. Giải thích vì sao `Expanded` thường xuất hiện cùng `ListView` trong `Column`.
3. Nêu vai trò khác nhau của `SafeArea` và `MediaQuery`.
4. Viết cách bạn quyết định khi nào bố cục cần chuyển sang hai vùng.

## 11. Câu hỏi ôn tập

### Câu 1
Widget nào phù hợp để xếp các nút cạnh nhau theo chiều ngang?

A. `Column`  
B. `Stack`  
C. `Row`  
D. `ListView`  

**Đáp án:** C. **Giải thích:** `Row` sắp các con theo chiều ngang; Column xếp dọc, Stack chồng lớp, còn ListView tạo danh sách cuộn.

### Câu 2
Một danh sách dài cần cuộn bên dưới tiêu đề trong `Column`. Cấu trúc nào phù hợp nhất?

A. Bọc `ListView` trong `Expanded`  
B. Đặt `ListView` vào `Stack` không giới hạn  
C. Đổi `Column` thành `Container`  
D. Thêm `Padding` quanh `ListView`  

**Đáp án:** A. **Giải thích:** `Expanded` cấp phần chiều cao còn lại cho danh sách; Padding chỉ tạo khoảng trống, không giải quyết ràng buộc thiếu giới hạn.

### Câu 3
Widget nào giúp nội dung tránh vùng hệ thống như tai thỏ hoặc thanh trạng thái?

A. `MediaQuery`  
B. `SafeArea`  
C. `Expanded`  
D. `Stack`  

**Đáp án:** B. **Giải thích:** SafeArea chèn khoảng đệm an toàn; MediaQuery cung cấp thông tin môi trường chứ không tự bố trí nội dung.

### Câu 4
Trong bố cục thích ứng, cách chọn thời điểm chuyển từ một cột sang hai vùng nào hợp lý? (chọn nhiều)

A. Dựa trên việc nội dung bắt đầu chật ở vùng khả dụng  
B. Dùng cùng một ngưỡng cho mọi ứng dụng bất kể nội dung  
C. Kiểm tra khả năng đọc và thao tác ở các kích thước  
D. Chuyển bố cục mỗi khi đổi màu chủ đề  

**Đáp án:** A, C. **Giải thích:** Ngưỡng nên xuất phát từ nhu cầu không gian và khả năng sử dụng; màu chủ đề không quyết định bố cục, và một ngưỡng chung không phù hợp mọi nội dung.

### Câu 5
Đúng hay sai: `Column` tự cuộn nội dung khi tổng chiều cao các con lớn hơn vùng hiển thị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Column chỉ xếp các con theo chiều dọc; dùng widget cuộn như ListView khi nội dung vượt vùng nhìn.

### Câu 6
Widget nào dùng để đặt nhãn lên trên ảnh trong cùng một vùng?

A. `Expanded`  
B. `Padding`  
C. `Column`  
D. `Stack`  

**Đáp án:** D. **Giải thích:** Stack cho phép các con nằm chồng trên cùng vùng; Positioned có thể xác định vị trí của nhãn.

### Câu 7
Giải thích ngắn cách phối hợp `MediaQuery` và bố cục thích ứng khi thiết kế cho điện thoại và máy tính bảng.

**Đáp án:** MediaQuery cung cấp thông tin về vùng hiển thị hiện tại. Ứng dụng dùng thông tin đó để chọn cách sắp xếp phù hợp, chẳng hạn một cột khi hẹp và danh sách cùng vùng chi tiết khi rộng.

## 12. Tóm tắt kiến thức
- `Row` xếp ngang, `Column` xếp dọc, `Stack` chồng các widget.
- `Container` và `Padding` hỗ trợ kích thước, trang trí và khoảng cách; `Expanded` chia phần không gian còn lại trong Flex.
- `ListView` phù hợp với nội dung dài cần cuộn; Column tự nó không cuộn.
- `SafeArea` tránh vùng hệ thống, còn `MediaQuery` cung cấp thông tin môi trường hiển thị.
- Bố cục thích ứng thay đổi cách sắp xếp dựa trên không gian và nhu cầu đọc, thao tác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Flutter Layouts
- Flutter API: Row, Column, Stack, Container, Padding, Expanded, ListView, SafeArea, MediaQuery, LayoutBuilder

## 14. Bài học tiếp theo
Tiếp tục với [Chủ đề, Material và thành phần giao diện](./03-chu-de-material-va-thanh-phan-giao-dien.md) để tìm hiểu cách áp dụng phong cách nhất quán và chọn thành phần giao diện phù hợp.
