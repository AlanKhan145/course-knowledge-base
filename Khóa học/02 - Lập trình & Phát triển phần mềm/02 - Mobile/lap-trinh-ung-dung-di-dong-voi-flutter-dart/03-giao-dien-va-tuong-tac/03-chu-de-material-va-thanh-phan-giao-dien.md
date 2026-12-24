---
id: "flutter-dart--14"
title: "Chủ đề, Material và thành phần giao diện"
description: "Thiết lập MaterialApp và chủ đề để phối màu, kiểu chữ, nút, biểu tượng và hình ảnh nhất quán trong giao diện Flutter sáng và tối."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "material", "theme"]
objectives:
  - "Giải thích vai trò của MaterialApp, ThemeData và các thành phần Material."
  - "So sánh cách khai báo giao diện dùng chung với cách tùy chỉnh riêng từng widget."
  - "Vận dụng chủ đề để thiết kế màu sắc, kiểu chữ, nút, biểu tượng và hình ảnh nhất quán."
  - "Thiết lập và sử dụng chủ đề sáng, tối trong ứng dụng Flutter."
prerequisites:
  - "Bố cục và giao diện thích ứng"
assessment: true
---

# Chủ đề, Material và thành phần giao diện

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn gom màu sắc, kiểu chữ và phong cách thành phần vào chủ đề dùng chung. Nhờ đó, giao diện dễ giữ nhất quán và có thể chuyển giữa chế độ sáng, tối mà không phải sửa từng màn hình.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi biết cách sắp xếp widget và thích ứng với kích thước màn hình, bước tiếp theo là làm cho các thành phần trông như thuộc về cùng một ứng dụng. Nếu mỗi nút, tiêu đề và biểu tượng tự đặt màu riêng, giao diện nhanh chóng thiếu nhất quán và khó đổi diện mạo. Flutter cung cấp các thành phần theo Material và cơ chế chủ đề để gom những quyết định trình bày vào một nơi. Bài này nối tiếp phần bố cục, tập trung vào cách thiết lập và sử dụng các thành phần đó.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của MaterialApp, ThemeData và các thành phần Material.
- [ ] So sánh cách khai báo giao diện dùng chung với cách tùy chỉnh riêng từng widget.
- [ ] Vận dụng chủ đề để thiết kế màu sắc, kiểu chữ, nút, biểu tượng và hình ảnh nhất quán.
- [ ] Thiết lập và sử dụng chủ đề sáng, tối trong ứng dụng Flutter.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Bố cục và giao diện thích ứng](./02-bo-cuc-va-giao-dien-thich-ung.md). Cần nhớ rằng giao diện Flutter là cây widget: widget cha có thể cung cấp thông tin cho widget con, và mỗi widget chịu trách nhiệm cho một phần giao diện. Chủ đề tận dụng cấu trúc này để cung cấp kiểu trình bày chung.

## 4. Thử đoán trước

1. Nếu đổi màu thương hiệu, bạn muốn sửa từng nút hay một cấu hình dùng chung?
2. Một nút có thể lấy kiểu mặc định từ đâu?
3. Chủ đề tối có tự làm cho một ảnh chụp sáng trở nên tối và dễ đọc hơn không?

## 5. Kiến thức cốt lõi

### 5.1. MaterialApp là điểm cấu hình ứng dụng

**MaterialApp** (ứng dụng gốc theo Material) thường bao bọc giao diện cấp cao nhất của ứng dụng Material. Nó cung cấp các khả năng chung như chủ đề, điều hướng và thông tin hiển thị cần thiết cho các widget con. Trong bài này, ta quan tâm đến thuộc tính `theme` và `darkTheme`: hai thuộc tính để chỉ định cấu hình sáng và tối.

Một ứng dụng nhỏ có thể bắt đầu như sau:

```dart
import 'package:flutter/material.dart';

void main() {
  runApp(
    MaterialApp(
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
        useMaterial3: true,
      ),
      home: const Scaffold(
        body: Center(child: Text('Xin chào')),
      ),
    ),
  );
}
```

`Scaffold` tạo khung trang Material phổ biến, còn `Text` hiển thị nội dung. Không bắt buộc mọi ứng dụng Flutter phải dùng MaterialApp; đây là lựa chọn phù hợp khi xây dựng trải nghiệm theo hệ thành phần Material.

### 5.2. ThemeData gom quy tắc giao diện

**ThemeData** (dữ liệu chủ đề) là cấu hình kiểu dùng chung. Nó chứa các lựa chọn như bảng màu, kiểu chữ, kiểu nút và nhiều thành phần khác. Widget con có thể đọc chủ đề gần nhất bằng `Theme.of(context)`, thay vì tự tạo lại giá trị.

**ColorScheme** (bảng màu vai trò) đặt tên màu theo mục đích, chẳng hạn `primary`, `onPrimary`, `surface` và `onSurface`. Dùng màu theo vai trò giúp nội dung trên nền có độ tương phản dự kiến và thuận tiện khi đổi chế độ. `ColorScheme.fromSeed` tạo một bảng màu từ màu hạt giống; nó không thay thế việc kiểm tra độ tương phản trong giao diện thực tế.

### 5.3. Màu sắc và kiểu chữ

Màu nên biểu đạt vai trò: màu chính cho hành động nổi bật, màu nền cho bề mặt, màu chữ phù hợp với nền. Tránh rải các giá trị màu tùy ý trong nhiều widget nếu đó là màu thương hiệu hoặc màu có thể cần đổi đồng loạt.

**TextTheme** (bộ kiểu chữ) tập hợp các kiểu chữ theo cấp bậc như tiêu đề, nội dung và nhãn. Có thể lấy kiểu qua `Theme.of(context).textTheme`, rồi chọn kiểu phù hợp như `titleLarge` hoặc `bodyMedium`. Cấp bậc rõ ràng giúp người đọc nhận ra tiêu đề, nội dung và thông tin phụ.

### 5.4. Nút, biểu tượng và thành phần Material

**Material components** (thành phần Material) là các widget dựng sẵn theo ngôn ngữ thiết kế Material, gồm nút, thanh ứng dụng, thẻ, trường nhập và nhiều thành phần khác. Chúng thường tích hợp hình dạng, trạng thái nhấn, phản hồi tương tác và hỗ trợ lấy kiểu từ chủ đề.

Ví dụ, `ElevatedButton` phù hợp cho hành động chính, `TextButton` cho hành động ít nhấn mạnh, còn `OutlinedButton` thể hiện hành động bằng đường viền. `IconButton` dành cho hành động biểu tượng, chẳng hạn nút đóng hoặc tìm kiếm. Dùng đúng loại giúp phân cấp hành động dễ hiểu; đừng chỉ chọn theo màu sắc.

Biểu tượng thường lấy từ `Icons`, ví dụ `Icons.search`. Có thể đặt màu và kích thước riêng, nhưng nên kiểm tra khả năng nhìn thấy trên nền và giữ kích thước nhất quán. Nút có biểu tượng mà không có nhãn hiển thị cần có mô tả ngữ nghĩa qua thuộc tính như `tooltip`, để người dùng hiểu hành động.

### 5.5. Hình ảnh trong giao diện

Widget `Image` hiển thị hình ảnh, còn `Image.asset` đọc tài nguyên đóng gói cùng ứng dụng sau khi tài nguyên được khai báo trong cấu hình dự án. `Image.network` tải ảnh từ mạng và cần xử lý trạng thái lỗi hoặc tải chậm trong ứng dụng thực tế. Thuộc tính `fit` kiểm soát cách ảnh lấp đầy vùng, ví dụ `BoxFit.cover` cắt phần thừa để phủ kín.

Chủ đề có thể ảnh hưởng nền bao quanh ảnh, nhưng không tự chỉnh sửa nội dung ảnh. Ảnh có chữ hoặc màu cố định cần được chọn sao cho vẫn dễ nhìn ở cả chế độ sáng lẫn tối.

### 5.6. Chủ đề sáng và tối

**Dark theme** (chủ đề tối) định nghĩa cách trình bày cho nền tối và nội dung phù hợp; chủ đề sáng phục vụ nền sáng. `MaterialApp` nhận `theme`, `darkTheme` và `themeMode`. `ThemeMode.system` chọn theo cài đặt hệ thống; `ThemeMode.light` và `ThemeMode.dark` buộc một chế độ.

| Cách đặt kiểu | Phạm vi | Khi nên dùng |
|---|---|---|
| `ThemeData` trong `MaterialApp` | Nhiều màn hình và widget con | Màu, chữ, nút dùng chung |
| `Theme.of(context)` | Đọc cấu hình chủ đề ở vị trí widget | Cần áp dụng màu hoặc chữ theo chủ đề |
| Thuộc tính riêng của widget | Một thành phần cụ thể | Ngoại lệ có chủ đích, như một nhãn cảnh báo |

### 5.7. Luồng áp dụng chủ đề

```mermaid
flowchart TD
  A["MaterialApp"] --> B["Chọn theme theo themeMode"]
  B --> C["ThemeData và ColorScheme"]
  C --> D["Widget đọc Theme.of"]
  D --> E["Nút, chữ, biểu tượng và bề mặt"]
```

Khi `themeMode` là `system`, hệ thống chọn bộ cấu hình sáng hoặc tối. Widget con đọc giá trị tương ứng tại thời điểm dựng giao diện. Cấu hình tập trung không có nghĩa mọi widget tự động trở nên phù hợp: màu cố định đặt trực tiếp trong widget vẫn là màu cố định.

## 6. Giải thích chi tiết

`Theme.of(context)` tìm chủ đề có hiệu lực tại vị trí của widget trong cây. Vì vậy, widget cần một `BuildContext` nằm dưới MaterialApp để đọc chủ đề ứng dụng. Nếu gọi từ nơi không có MaterialApp tổ tiên, không thể kỳ vọng nhận được cấu hình Material mong muốn.

Có thể tùy biến thành phần qua các thuộc tính trong ThemeData, chẳng hạn `textTheme` hoặc `elevatedButtonTheme`. Điều này thích hợp khi nhiều nơi cần cùng kiểu. Ngược lại, đặt `style` riêng trên một widget hợp lý khi đó là ngoại lệ rõ ràng, nhưng nếu lặp lại ở nhiều màn hình, nên đưa quy tắc trở lại chủ đề.

> [!TIP] Mẹo
> Chọn màu theo vai trò như `primary` và `surface`, thay vì nhớ mã màu ở từng màn hình. Khi chủ đề đổi, các widget đọc đúng vai trò sẽ cùng cập nhật.

> [!WARNING] Cảnh báo
> Đặt `color: Colors.black` trực tiếp cho văn bản có thể khiến chữ khó đọc trên nền tối. Ưu tiên màu từ ColorScheme hoặc TextTheme nếu nội dung cần thích ứng với chủ đề.

Chủ đề sáng và tối cần được thiết kế như hai bộ phối hợp, không chỉ là đảo màu nền. Nền, chữ, viền, biểu tượng và trạng thái tương tác phải được cân nhắc cùng nhau. Đặc biệt, ảnh nền hoặc biểu đồ có màu mã hóa ý nghĩa cần được kiểm tra riêng.

> [!NOTE] Ghi chú
> Material 3 là hệ thiết kế hiện đại được Flutter hỗ trợ. Thuộc tính `useMaterial3` điều khiển việc sử dụng kiểu Material 3 trong ThemeData; hãy chọn nhất quán và kiểm tra giao diện trên phiên bản Flutter mà dự án sử dụng.

## 7. Ví dụ minh họa

Giả sử ứng dụng ghi chú có thanh tiêu đề, một nút tạo ghi chú, biểu tượng tìm kiếm và danh sách thẻ. Ta muốn các thành phần giữ cùng màu nhấn và tự theo chế độ sáng tối.

Bước 1: tạo hai cấu hình chủ đề. Dùng cùng màu hạt giống để tạo bảng màu có quan hệ nhất quán; cấu hình tối đặt `Brightness.dark`.

Bước 2: đưa cả hai vào MaterialApp và chọn `ThemeMode.system`. Khi thiết bị đổi chế độ, ứng dụng dùng cấu hình tương ứng.

Bước 3: trong màn hình, đọc màu từ `Theme.of(context).colorScheme`. Không đặt màu chữ thành đen cố định. Nút tạo ghi chú dùng ElevatedButton vì đó là hành động chính; tìm kiếm dùng IconButton kèm tooltip.

```dart
import 'package:flutter/material.dart';

void main() {
  runApp(
    MaterialApp(
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
        useMaterial3: true,
      ),
      darkTheme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.teal,
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
      ),
      themeMode: ThemeMode.system,
      home: const NotesHome(),
    ),
  );
}

class NotesHome extends StatelessWidget {
  const NotesHome({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Ghi chú'),
        actions: [
          IconButton(
            tooltip: 'Tìm kiếm',
            onPressed: () {},
            icon: const Icon(Icons.search),
          ),
        ],
      ),
      body: Center(
        child: ElevatedButton(
          onPressed: () {},
          child: const Text('Tạo ghi chú'),
        ),
      ),
      backgroundColor: colors.surface,
    );
  }
}
```

Nút và thanh ứng dụng có thể lấy kiểu mặc định từ chủ đề Material. `colors.surface` giữ màu nền theo chế độ đang chọn. Trong ứng dụng thật, các callback rỗng cần được thay bằng hành động phù hợp; ví dụ này chỉ minh họa cấu hình giao diện.

## 8. Thực hành

Tạo một màn hình hồ sơ đơn giản có tiêu đề, ảnh đại diện, tên người dùng, nút chỉnh sửa và nút biểu tượng cài đặt. Yêu cầu: thiết lập chủ đề sáng và tối, dùng `ThemeMode.system`, lấy kiểu chữ và màu từ chủ đề ở những vị trí phù hợp, đồng thời thêm tooltip cho nút biểu tượng.

- [ ] Khai báo `MaterialApp` với `theme`, `darkTheme` và `themeMode`.
- [ ] Tạo bảng màu bằng `ColorScheme.fromSeed`.
- [ ] Dùng `TextTheme` hoặc kiểu chữ lấy từ `Theme.of(context)`.
- [ ] Chọn loại nút theo mức độ quan trọng của hành động.
- [ ] Kiểm tra ảnh và biểu tượng trên cả nền sáng lẫn nền tối.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm là tạo `ThemeData` sáng và tối từ cùng màu hạt giống, với độ sáng tương ứng. Trong màn hình, dùng `Scaffold`, `AppBar`, `CircleAvatar` chứa `Image.asset` hoặc ảnh mạng, và `ElevatedButton` cho hành động chỉnh sửa. Nút cài đặt dùng `IconButton` với `tooltip: 'Cài đặt'`. Lấy tiêu đề từ `Theme.of(context).textTheme.titleLarge` và màu nền từ `Theme.of(context).colorScheme.surface`; nhớ khai báo ảnh asset trong cấu hình dự án nếu dùng `Image.asset`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ThemeData với MaterialApp** — ThemeData chứa quy tắc kiểu; MaterialApp đưa chủ đề vào phạm vi ứng dụng.
- **Nhầm màu chủ đề với màu tự chỉnh** — màu lấy từ ColorScheme có thể đổi theo chủ đề; giá trị màu cố định trong widget thì không tự đổi.
- **Nhầm Icon với nút biểu tượng** — `Icon` chỉ vẽ hình; `IconButton` cung cấp vùng tương tác và callback.
- **Nhầm chủ đề tối với tự xử lý ảnh** — chủ đề đổi các kiểu giao diện được cấu hình, không chỉnh pixel của ảnh.

## 10. Giải thích bằng lời của bạn

1. MaterialApp có vai trò gì trong cấu hình giao diện ứng dụng?
2. Vì sao nên gom màu sắc và kiểu chữ phổ biến vào ThemeData?
3. Khi nào nên dùng một kiểu riêng cho widget thay vì kiểu từ chủ đề?
4. Cần kiểm tra những gì khi bật chế độ tối cho màn hình có ảnh và biểu tượng?

## 11. Câu hỏi ôn tập

### Câu 1

Thuộc tính nào của MaterialApp cung cấp cấu hình chủ đề sáng chính?

A. `theme`  
B. `home`  
C. `routes`  
D. `title`  

**Đáp án:** A. **Giải thích:** `theme` nhận ThemeData cho chủ đề sáng; các thuộc tính còn lại lần lượt liên quan đến màn hình gốc, điều hướng và tiêu đề ứng dụng.

### Câu 2

Widget nào thường dùng để đọc bảng màu của chủ đề có hiệu lực tại vị trí hiện tại?

A. `Scaffold.of(context).colorScheme`  
B. `Theme.of(context).colorScheme`  
C. `Icons.of(context).colorScheme`  
D. `MaterialApp.of(context).colorScheme`  

**Đáp án:** B. **Giải thích:** Theme.of(context) trả về ThemeData có hiệu lực, từ đó có thể đọc ColorScheme.

### Câu 3

Khi một biểu tượng đơn thuần cần thực hiện hành động nhấn, widget nào phù hợp?

A. `Text`  
B. `Image`  
C. `IconButton`  
D. `ThemeData`  

**Đáp án:** C. **Giải thích:** IconButton vừa hiển thị biểu tượng vừa cung cấp callback tương tác; Icon chỉ vẽ biểu tượng.

### Câu 4

Cách nào giúp MaterialApp chọn chủ đề theo cài đặt giao diện của thiết bị?

A. `themeMode: ThemeMode.light`  
B. `themeMode: ThemeMode.dark`  
C. `brightness: Brightness.system`  
D. `themeMode: ThemeMode.system`  

**Đáp án:** D. **Giải thích:** ThemeMode.system cho phép ứng dụng theo chế độ hệ thống; light và dark lần lượt cố định chế độ.

### Câu 5

Mục nào nên được xử lý trong chủ đề để nhiều màn hình cùng dùng phong cách nút nhất quán? (chọn nhiều)

A. `elevatedButtonTheme`  
B. `textTheme`  
C. `onPressed` của một nút cụ thể  
D. `colorScheme`  

**Đáp án:** A, B, D. **Giải thích:** elevatedButtonTheme, textTheme và colorScheme là cấu hình trình bày dùng chung; callback onPressed là hành vi của một nút cụ thể.

### Câu 6

Đúng hay sai: Khi bật chủ đề tối, mọi ảnh được hiển thị trong ứng dụng sẽ tự đổi màu để phù hợp với nền tối.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chủ đề không sửa nội dung pixel của ảnh; cần chọn và kiểm tra ảnh riêng để phù hợp với cả hai nền.

### Câu 7

Vì sao một ứng dụng nên dùng màu theo vai trò trong ColorScheme thay vì lặp lại mã màu cố định cho nhiều widget? Nêu một hệ quả khi chuyển sang chế độ tối.

**Đáp án:** Màu theo vai trò giúp nhiều widget dùng chung một quy tắc và dễ đổi đồng bộ. Khi chuyển sang chế độ tối, các widget đọc màu từ chủ đề có thể nhận màu phù hợp, còn màu cố định có nguy cơ gây tương phản kém.

## 12. Tóm tắt kiến thức

- MaterialApp là nơi phổ biến để cung cấp cấu hình chủ đề cho cây widget ứng dụng.
- ThemeData gom màu, kiểu chữ và kiểu thành phần dùng chung.
- ColorScheme và TextTheme giúp chọn màu, chữ theo vai trò thay vì đặt tùy tiện.
- Nút, biểu tượng và ảnh có vai trò khác nhau; thành phần tương tác cần hành vi và mô tả phù hợp.
- theme, darkTheme và themeMode hỗ trợ giao diện sáng, tối và lựa chọn theo hệ thống.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- MaterialApp, ThemeData, ColorScheme, TextTheme và Material components trong Flutter.

## 14. Bài học tiếp theo

Tiếp tục với [Điều hướng và truyền dữ liệu giữa màn hình](./04-dieu-huong-va-truyen-du-lieu-giua-man-hinh.md) để kết nối các màn hình và chuyển thông tin giữa chúng.
