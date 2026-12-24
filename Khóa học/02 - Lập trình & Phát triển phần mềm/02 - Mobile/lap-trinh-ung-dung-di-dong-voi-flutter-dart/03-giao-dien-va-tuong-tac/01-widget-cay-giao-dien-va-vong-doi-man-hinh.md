---
id: "flutter-dart--12"
title: "Widget, cây giao diện và vòng đời màn hình"
description: "Giải thích widget, context, key và vòng đời State để xây dựng màn hình Flutter có cấu trúc, tái sử dụng và cập nhật đúng."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "widget-tree", "state-lifecycle"]
objectives:
  - "Giải thích vai trò của widget, widget tree và BuildContext trong quá trình dựng giao diện."
  - "So sánh StatelessWidget và StatefulWidget, đồng thời mô tả vòng đời cơ bản của State."
  - "Nhận diện khi nào cần dùng Key để giữ đúng danh tính widget trong cây giao diện."
  - "Vận dụng cách chia giao diện thành widget nhỏ có thể tái sử dụng."
prerequisites:
  - "Ôn tập: Dart và kiến trúc ứng dụng"
assessment: true
---

# Widget, cây giao diện và vòng đời màn hình

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách Flutter mô tả giao diện bằng widget, liên kết các widget thành cây và cập nhật phần cần thiết khi dữ liệu đổi. Hiểu vòng đời của State và danh tính widget giúp bạn tránh lỗi giao diện, đồng thời chia màn hình thành các phần dễ đọc và tái sử dụng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở các bài trước, bạn đã học Dart, class và cách tổ chức ứng dụng; giờ ta dùng những kiến thức đó để diễn tả màn hình Flutter. Một nút, dòng chữ, khoảng đệm hay cả màn hình đều có thể được mô tả bằng widget. Các widget lồng nhau tạo thành cây giao diện, còn Flutter dùng cây này cùng trạng thái hiện tại để dựng hình. Bài này đặt nền móng cho các bài tiếp theo về bố cục, chủ đề, điều hướng và tương tác.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của widget, widget tree và BuildContext trong quá trình dựng giao diện.
- [ ] So sánh StatelessWidget và StatefulWidget, đồng thời mô tả vòng đời cơ bản của State.
- [ ] Nhận diện khi nào cần dùng Key để giữ đúng danh tính widget trong cây giao diện.
- [ ] Vận dụng cách chia giao diện thành widget nhỏ có thể tái sử dụng.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Dart và kiến trúc ứng dụng](../02-dart-va-kien-truc-ung-dung/05-on-tap-dart-va-kien-truc-ung-dung.md) nếu cần ôn class, hàm và cấu trúc tệp Dart. Hai ý cần nhớ: class có thể đóng gói dữ liệu cùng hành vi; hàm nhận đầu vào và trả về kết quả. Flutter tận dụng class để định nghĩa widget, thường bằng cách kế thừa từ một lớp widget có sẵn.

## 4. Thử đoán trước

1. Một dòng chữ đổi khi người dùng bấm nút. Phần nào của giao diện cần được dựng lại?
2. Nếu hai ô danh sách đổi vị trí, Flutter dựa vào điều gì để biết trạng thái nào thuộc về ô nào?
3. Vì sao tách một nút dùng nhiều lần thành widget riêng có thể giúp mã dễ sửa?

## 5. Kiến thức cốt lõi

### 5.1. Widget là mô tả giao diện

**Widget** (thành phần giao diện) là đối tượng bất biến mô tả một phần giao diện hoặc cấu hình cho phần đó. Widget không phải bản thân pixel đang hiển thị. Chẳng hạn, `Text('Xin chào')` mô tả nội dung chữ; `Padding` mô tả khoảng đệm; `Column` mô tả cách xếp các con theo chiều dọc. Flutter kết hợp các mô tả này để bố trí và vẽ giao diện.

Một widget thường là một đối tượng Dart được tạo lại khi cần. Tạo widget mới không đồng nghĩa với việc toàn bộ màn hình bị xóa rồi vẽ lại theo cách thủ công. Flutter so sánh cấu hình mới với cấu hình cũ, rồi cập nhật các phần liên quan.

### 5.2. Widget tree và BuildContext

**Widget tree** (cây widget) là cấu trúc cha-con của các widget. Ví dụ, một màn hình có thể gồm `Scaffold`, bên trong là `AppBar` và vùng nội dung; vùng nội dung có `Column`, rồi đến chữ và nút. Cây giúp ta lần theo quan hệ: widget nào chứa widget nào, và cấu hình nào ảnh hưởng đến phần con.

**BuildContext** (ngữ cảnh dựng giao diện) là tham chiếu đến vị trí của một widget trong cây. Flutter truyền context vào hàm `build`; qua đó widget có thể tìm một cấu hình hoặc đối tượng được cung cấp bởi tổ tiên, chẳng hạn chủ đề giao diện. Context không phải một “hộp” chứa dữ liệu tùy ý, cũng không nên được giữ để dùng tùy tiện sau khi widget đã rời cây.

```mermaid
flowchart TD
  A["MaterialApp"] --> B["Scaffold"]
  B --> C["Column"]
  C --> D["Text"]
  C --> E["ElevatedButton"]
```

Trong sơ đồ, `Column` là cha của `Text` và nút. Context tại vị trí của một widget cho phép truy vấn những thứ được cung cấp từ các tổ tiên phù hợp trong cây.

### 5.3. StatelessWidget và StatefulWidget

**StatelessWidget** (widget không quản lý trạng thái thay đổi nội bộ) phù hợp khi giao diện chỉ phụ thuộc vào cấu hình đầu vào và dữ liệu bên ngoài. Ví dụ, một nhãn hiển thị tên nhận qua constructor. Nếu tên đổi, cha có thể tạo cấu hình widget mới.

**StatefulWidget** (widget có phần trạng thái thay đổi) dùng khi một phần giao diện cần nhớ dữ liệu thay đổi trong thời gian widget còn gắn với cây, như công tắc bật/tắt hoặc số lần bấm. Lớp StatefulWidget vẫn bất biến; đối tượng **State** (đối tượng trạng thái) riêng giữ dữ liệu có thể đổi và tạo giao diện qua `build`.

| Đặc điểm | StatelessWidget | StatefulWidget |
|---|---|---|
| Dữ liệu nội bộ thay đổi theo tương tác | Không tự quản lý | State có thể quản lý |
| Cách cập nhật thường gặp | Cha truyền cấu hình mới | Gọi setState hoặc nhận cấu hình mới |
| Ví dụ | Nhãn tên, biểu tượng tĩnh | Bộ đếm, trạng thái bật/tắt |
| Có cần lớp State riêng | Không | Có |

Không nên mặc định dùng StatefulWidget cho mọi thứ. Nếu dữ liệu không cần đổi tại chỗ, widget không trạng thái thường đơn giản hơn. Ngược lại, trạng thái nào ảnh hưởng giao diện phải được biểu diễn rõ để Flutter biết lúc nào dựng lại.

### 5.4. Vòng đời của State

Khi Flutter gắn một StatefulWidget vào cây, nó tạo đối tượng State và gọi `initState` một lần cho đối tượng State đó. Đây là nơi phù hợp để khởi tạo dữ liệu phụ thuộc vào lần gắn đầu tiên. Sau đó Flutter gọi `build` để lấy mô tả giao diện. Khi cấu hình widget cùng vị trí được thay đổi mà vẫn giữ cùng State, Flutter gọi `didUpdateWidget`; khi cần dựng lại, `build` có thể được gọi nhiều lần.

Khi State bị gỡ khỏi cây, Flutter gọi `deactivate`. Nó có thể được gắn lại trong một số tình huống tái cấu trúc cây; nếu bị loại bỏ hẳn, `dispose` được gọi để giải phóng tài nguyên như controller hoặc đăng ký lắng nghe. Không gọi setState sau dispose.

Luồng khái quát:

```mermaid
flowchart LR
  A["Tạo State"] --> B["initState"]
  B --> C["build"]
  C --> D["setState hoặc cấu hình mới"]
  D --> C
  C --> E["deactivate"]
  E --> F["dispose"]
```

Đây là mô hình dễ nhớ, không phải cam kết rằng mọi lần build đều đi qua toàn bộ các bước theo một chu kỳ lặp cố định. Flutter có thể gọi build vì nhiều lý do; mã build nên chỉ mô tả giao diện và không tạo tác dụng phụ lặp lại.

### 5.5. Key và danh tính widget

**Key** (khóa nhận diện) giúp Flutter xác định widget nào tương ứng với widget nào khi các widget cùng cấp được thêm, xóa hoặc đổi thứ tự. Không phải widget nào cũng cần key. Với danh sách tĩnh đơn giản, Flutter thường ghép theo vị trí và loại widget. Nhưng nếu mỗi hàng có State riêng và danh sách được sắp xếp lại, chỉ dựa vào vị trí có thể khiến trạng thái bị gắn nhầm hàng.

**ValueKey** thường nhận một giá trị ổn định, chẳng hạn mã duy nhất của mục dữ liệu. Key cần ổn định và không trùng trong phạm vi phù hợp. Key không thay thế mô hình dữ liệu hay cơ chế quản lý trạng thái; nó giúp Flutter giữ đúng danh tính khi đối chiếu cây widget.

### 5.6. Chia giao diện thành widget tái sử dụng

Một màn hình dài có thể tách thành các widget theo vai trò: thẻ thông tin, hàng danh sách, nút hành động. Widget con nhận dữ liệu qua constructor và phát sự kiện qua callback nếu cần. Cách này làm rõ trách nhiệm, giảm lặp mã và giúp một thay đổi cục bộ ít ảnh hưởng phần khác.

Chỉ tách khi ranh giới có ý nghĩa: một phần được dùng lại, có dữ liệu hoặc hành vi riêng, hoặc làm cho hàm build dễ đọc hơn. Không cần tạo widget mới cho từng dòng lệnh nếu việc đó khiến luồng dữ liệu khó lần theo. State nên đặt ở nơi gần nhất có thể nhưng đủ cao để các phần cần dùng chung cùng truy cập.

## 6. Giải thích chi tiết

Widget giống bản mô tả, còn giao diện trên màn hình là kết quả Flutter tạo từ các mô tả đó. Khi trạng thái đổi, widget State gọi `setState` để báo rằng cấu hình giao diện cần được tính lại. Lời gọi này không trực tiếp vẽ một pixel; nó đánh dấu phần liên quan để Flutter chạy lại build trong chu kỳ dựng giao diện thích hợp. Vì vậy, `build` nên nhanh, có thể được gọi thường xuyên và không nên gọi mạng, ghi tệp hay tạo tác dụng phụ.

Một nguyên tắc hữu ích là phân biệt cấu hình với trạng thái. Tên sản phẩm có thể đến từ cha và là cấu hình của widget con; trạng thái “đang chọn” có thể nằm trong widget tương tác. Nếu nhiều vùng phải phản ứng đồng bộ với cùng dữ liệu, đặt trạng thái ở cha chung rồi truyền giá trị và callback xuống. Quản lý trạng thái quy mô lớn sẽ được học riêng ở bài sau của khóa.

Context gắn với vị trí trong cây, nên vị trí của nó quan trọng. Ví dụ, muốn lấy chủ đề từ tổ tiên thì truy vấn phải diễn ra dưới tổ tiên cung cấp chủ đề. Lưu context lâu dài hoặc dùng sau khi widget không còn hợp lệ có thể gây lỗi. Trong mã bất đồng bộ, cần kiểm tra State còn mounted trước khi cập nhật sau khi chờ tác vụ; điều này ngăn cập nhật một State đã bị gỡ.

> [!TIP] Đặt State gần
> Giữ trạng thái trong widget nhỏ nhất có thể nếu chỉ widget đó cần nó. Nếu nhiều widget anh em cùng cần dữ liệu, nâng State lên cha chung và truyền dữ liệu qua constructor.

> [!WARNING] Build không phải khởi tạo
> Flutter có thể gọi `build` nhiều lần. Đừng khởi tạo controller lặp lại hoặc thực hiện tác vụ mạng trong build. Dùng `initState` cho khởi tạo theo vòng đời, và `dispose` để dọn tài nguyên tương ứng.

Key giải quyết một vấn đề khác với State: nó giữ mối liên hệ giữa cấu hình mới và danh tính cũ khi cây biến đổi. Với danh sách hàng có State, dùng key theo mã dữ liệu giúp một hàng giữ trạng thái của chính nó khi đổi thứ tự. Dùng chỉ số vị trí làm key thường không phù hợp nếu thứ tự thay đổi, vì vị trí không còn đại diện cho cùng một mục.

> [!NOTE] Không cần Key mọi nơi
> Hãy thêm Key khi cần danh tính ổn định, nhất là danh sách có thể thay đổi thứ tự hoặc widget cần được nhận diện chính xác. Key tùy tiện không làm ứng dụng nhanh hơn và cũng không sửa được dữ liệu sai.

## 7. Ví dụ minh họa

Giả sử bạn xây dựng thẻ cho mỗi công việc. Thẻ hiển thị tên, nút đánh dấu hoàn thành và có thể được dùng trong nhiều màn hình.

Bước 1: tạo widget con nhận tên, trạng thái ban đầu và callback. Phần hiển thị tên không cần tự biết dữ liệu đến từ đâu; nó nhận cấu hình rõ ràng qua constructor.

Bước 2: quyết định nơi giữ trạng thái. Nếu chỉ một thẻ cần phản hồi độc lập, StatefulWidget phù hợp. Nếu trạng thái hoàn thành phải đồng bộ với bộ lọc và tổng số ở màn hình cha, cha nên giữ trạng thái rồi truyền xuống. Với ví dụ nhỏ này, thẻ tự giữ trạng thái để minh họa vòng đời.

Bước 3: dùng `setState` trong callback của nút để đổi giá trị và yêu cầu dựng lại. `build` chỉ mô tả chữ và nút dựa trên giá trị hiện tại.

```dart
import 'package:flutter/material.dart';

class TaskCard extends StatefulWidget {
  const TaskCard({
    super.key,
    required this.title,
    this.initiallyDone = false,
  });

  final String title;
  final bool initiallyDone;

  @override
  State<TaskCard> createState() => _TaskCardState();
}

class _TaskCardState extends State<TaskCard> {
  late bool isDone;

  @override
  void initState() {
    super.initState();
    isDone = widget.initiallyDone;
  }

  @override
  Widget build(BuildContext context) {
    return ListTile(
      title: Text(widget.title),
      trailing: IconButton(
        icon: Icon(isDone ? Icons.check_circle : Icons.circle_outlined),
        onPressed: () => setState(() => isDone = !isDone),
      ),
    );
  }
}
```

Ở đây, `TaskCard` là cấu hình bất biến, còn `_TaskCardState` giữ giá trị đổi được. `initState` lấy giá trị ban đầu khi State được tạo. Mỗi lần bấm, setState đổi giá trị; build tiếp theo chọn biểu tượng phù hợp. `super.key` chuyển key tùy chọn từ constructor đến lớp cha. Nếu cha cần thay đổi `initiallyDone` về sau và muốn thẻ phản ánh thay đổi đó, cần thiết kế đồng bộ qua `didUpdateWidget` hoặc chuyển quyền sở hữu trạng thái lên cha; giá trị “ban đầu” không tự trở thành liên kết hai chiều.

Để dùng nhiều thẻ trong danh sách có thể sắp xếp, cha có thể gán `ValueKey(task.id)` cho từng TaskCard. Mỗi mã phải ổn định và duy nhất trong danh sách liên quan.

## 8. Thực hành

Tự thiết kế một hàng hiển thị tên ghi chú và biểu tượng yêu thích. Yêu cầu: tên nhận từ constructor; khi bấm biểu tượng, trạng thái yêu thích đổi và biểu tượng cập nhật. Hãy xác định widget nào là StatefulWidget, State giữ gì, callback đặt ở đâu nếu cha cần biết thay đổi, và key nào có ích nếu các ghi chú được sắp xếp lại.

- [ ] Viết widget nhận tên và trạng thái ban đầu qua constructor.
- [ ] Viết State với `initState` và hàm `build`.
- [ ] Cập nhật trạng thái bằng `setState`, không làm tác vụ phụ trong build.
- [ ] Thêm ValueKey theo mã ghi chú khi tạo hàng trong danh sách.
- [ ] Nêu một lý do để chuyển trạng thái lên cha thay vì giữ trong hàng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tạo một StatefulWidget như TaskCard, với `title`, `id` nếu cần, và `initiallyFavorite`. State giữ biến boolean `isFavorite`, gán ban đầu trong `initState`, rồi dùng `IconButton` trong build. Callback onPressed gọi setState để đảo biến. Cha dùng `ValueKey(note.id)` để giữ danh tính hàng khi đổi thứ tự. Nếu danh sách, bộ lọc hoặc số lượng yêu thích ở cha cần cập nhật cùng lúc, truyền callback từ cha xuống và để cha sở hữu trạng thái chính; hàng khi đó có thể là StatelessWidget nhận giá trị hiện tại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm widget với giao diện đã vẽ** — widget là mô tả cấu hình; Flutter dùng nó để tạo và cập nhật kết quả hiển thị.
- **Nhầm StatefulWidget với State** — StatefulWidget là cấu hình bất biến; State giữ dữ liệu thay đổi và tồn tại theo vòng đời gắn với cây.
- **Nhầm build với nơi chạy tác vụ một lần** — build có thể chạy lại; khởi tạo tài nguyên ở initState và dọn ở dispose.
- **Nhầm Key là dữ liệu trạng thái** — Key giúp nhận diện widget khi đối chiếu cây; dữ liệu vẫn cần được quản lý và cập nhật riêng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả widget và widget tree bằng một ví dụ màn hình quen thuộc.
2. Khi nào bạn chọn StatelessWidget, và khi nào cần StatefulWidget?
3. BuildContext giúp widget làm gì, và vì sao cần dùng đúng vị trí?
4. Key giải quyết vấn đề gì khi danh sách thay đổi thứ tự?

## 11. Câu hỏi ôn tập

### Câu 1

Widget trong Flutter phù hợp nhất với mô tả nào?

A. Đối tượng mô tả cấu hình cho một phần giao diện  
B. Ảnh chụp pixel cố định của toàn bộ màn hình  
C. Một vùng nhớ bắt buộc tồn tại suốt ứng dụng  
D. Tệp chứa duy nhất mã Dart của một màn hình  

**Đáp án:** A. **Giải thích:** Widget mô tả giao diện hoặc cấu hình của phần giao diện; Flutter dùng các mô tả đó để dựng và cập nhật kết quả.

### Câu 2

BuildContext chủ yếu cho biết điều gì?

A. Tên class cha của một widget trong Dart  
B. Vị trí widget trong cây để truy vấn cấu hình từ tổ tiên  
C. Toàn bộ lịch sử các lần người dùng chạm màn hình  
D. Danh sách mọi widget đang được lưu trên thiết bị  

**Đáp án:** B. **Giải thích:** Context gắn với vị trí của widget trong cây và hỗ trợ tìm các đối tượng được cung cấp từ tổ tiên phù hợp.

### Câu 3

Widget nào thích hợp hơn cho một nút bật/tắt tự giữ giá trị đang bật?

A. StatelessWidget với biến toàn cục thay đổi tùy ý  
B. Một hàm build được gọi trực tiếp từ sự kiện  
C. StatefulWidget cùng State giữ giá trị và gọi setState  
D. MaterialApp mới được tạo sau mỗi lần bấm  

**Đáp án:** C. **Giải thích:** State giữ dữ liệu thay đổi và setState báo giao diện cần dựng lại; các lựa chọn kia không biểu diễn trạng thái đúng cách.

### Câu 4

Mục đích phù hợp của ValueKey(task.id) trong danh sách có thể đổi thứ tự là gì?

A. Ép Flutter không bao giờ gọi lại build  
B. Lưu nội dung công việc xuống bộ nhớ bền vững  
C. Làm mọi widget trong danh sách dùng chung một State  
D. Giúp Flutter ghép cấu hình với đúng mục có danh tính ổn định  

**Đáp án:** D. **Giải thích:** Key theo mã ổn định giúp giữ quan hệ danh tính khi các hàng đổi vị trí; key không lưu trữ dữ liệu hay ngăn build.

### Câu 5

Đúng hay sai: Nhận định sau đúng hay sai: Hàm build là nơi phù hợp để gửi yêu cầu mạng vì nó chỉ chạy đúng một lần khi màn hình xuất hiện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Build có thể được gọi nhiều lần nên không phù hợp cho tác vụ phụ lặp lại như gọi mạng; tác vụ cần gắn với vòng đời hoặc tầng dữ liệu thích hợp.

### Câu 6

Cách nào thể hiện đúng trách nhiệm của StatefulWidget và State? (chọn nhiều)

A. StatefulWidget mang cấu hình bất biến; State giữ dữ liệu thay đổi  
B. State chỉ dùng để vẽ pixel và không có vòng đời  
C. initState có thể khởi tạo dữ liệu theo lần gắn đầu tiên  
D. dispose là nơi phù hợp để tạo lại controller sau mỗi build  

**Đáp án:** A, C. **Giải thích:** Widget là cấu hình và State nắm dữ liệu thay đổi; initState chạy khi State được gắn lần đầu. dispose dùng để dọn tài nguyên, không tạo lại controller.

### Câu 7

Vì sao nên chia một màn hình thành các widget nhỏ có vai trò rõ ràng? Trả lời ngắn gọn.

**Đáp án:** Widget nhỏ giúp mỗi phần có trách nhiệm dễ hiểu, giảm lặp lại và dễ sửa riêng. Dữ liệu truyền qua constructor và sự kiện qua callback làm luồng trao đổi rõ ràng.

## 12. Tóm tắt kiến thức

- Widget là mô tả bất biến của một phần giao diện; các widget cha-con tạo thành widget tree.
- BuildContext chỉ vị trí widget trong cây, giúp truy vấn cấu hình từ tổ tiên phù hợp.
- StatelessWidget dùng cho cấu hình không có trạng thái nội bộ thay đổi; StatefulWidget đi cùng State để giữ dữ liệu đổi được.
- State có các mốc quan trọng như initState, build, deactivate và dispose; build có thể được gọi nhiều lần.
- Key giúp Flutter giữ đúng danh tính widget khi cấu trúc hoặc thứ tự con thay đổi.
- Chia giao diện theo trách nhiệm và đặt State ở nơi phù hợp để dễ dùng lại, kiểm soát dữ liệu.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Widget, State và BuildContext trong Flutter
- Flutter widget lifecycle
- Flutter keys và identity

## 14. Bài học tiếp theo

Tiếp tục với [Bố cục và giao diện thích ứng](./02-bo-cuc-va-giao-dien-thich-ung.md) để sắp xếp các widget thành màn hình dùng tốt trên nhiều kích thước và hướng hiển thị.
