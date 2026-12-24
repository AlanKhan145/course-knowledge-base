---
id: "flutter-dart--10"
title: "Tổ chức ứng dụng và package"
description: "Bạn sẽ biết cách chia mã Flutter thành các phần dễ tìm, dễ đọc và quản lý package có kiểm soát."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "kien-truc", "package"]
objectives:
  - "Giải thích được vai trò của thư mục và tệp cấu hình trong dự án Flutter."
  - "So sánh cách tổ chức mã theo tính năng và theo lớp."
  - "Vận dụng import và export để giới hạn, kết nối các phần mã."
  - "Mô tả cách thêm package, khóa phiên bản và tách widget để giữ mã dễ đọc."
prerequisites:
  - "Null safety, ngoại lệ và Future"
assessment: true
---

# Tổ chức ứng dụng và package

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn sắp xếp mã để ứng dụng dễ mở rộng, đồng thời quản lý package bên ngoài một cách có chủ đích.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi ứng dụng còn nhỏ, bạn có thể đặt nhiều lớp và màn hình trong vài tệp mà vẫn tìm được mọi thứ. Khi thêm tính năng, cách làm đó khiến việc sửa một nơi dễ ảnh hưởng nơi khác và khó biết mã nào thuộc trách nhiệm nào. Dart và Flutter cho phép chia mã thành thư mục, tệp, thư viện và package. Bài này nằm sau phần ngôn ngữ Dart, giúp bạn chuẩn bị cấu trúc trước khi học sâu về giao diện, trạng thái và dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của thư mục và tệp cấu hình trong dự án Flutter.
- [ ] So sánh cách tổ chức mã theo tính năng và theo lớp.
- [ ] Vận dụng import và export để giới hạn, kết nối các phần mã.
- [ ] Mô tả cách thêm package, khóa phiên bản và tách widget để giữ mã dễ đọc.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Null safety, ngoại lệ và Future](./03-null-safety-ngoai-le-va-future.md). Hãy nhớ rằng một lớp có thể được khai báo trong một tệp Dart, và một hàm bất đồng bộ có thể trả về `Future`. Hai ý này đủ để theo dõi các ví dụ dưới đây.

## 4. Thử đoán trước

1. Khi một ứng dụng có nhiều tính năng, bạn sẽ tìm mã của một tính năng bằng cách nào?
2. Tệp `pubspec.yaml` có thể giúp dự án quản lý những gì?
3. Vì sao không nên để toàn bộ giao diện của màn hình trong một widget lớn?

## 5. Kiến thức cốt lõi

### 5.1. Thư mục và tệp trong dự án Flutter

Dự án Flutter thường có thư mục `lib` chứa mã Dart của ứng dụng. Tệp `lib/main.dart` thường là điểm bắt đầu: hàm `main` khởi chạy ứng dụng và có thể gọi `runApp`. Các thư mục nền tảng như `android` hoặc `ios` chứa phần cấu hình, mã tích hợp và tài nguyên riêng của nền tảng; phần lớn ứng dụng Flutter thông thường được viết trong `lib`.

`test` thường chứa kiểm thử Dart. `assets` là nơi nhóm có thể đặt ảnh, phông chữ hoặc dữ liệu đóng gói cùng ứng dụng; muốn Flutter sử dụng một tài nguyên, dự án cần khai báo nó trong `pubspec.yaml`. Không phải dự án nào cũng có cùng tập thư mục, vì công cụ và lựa chọn nền tảng có thể làm cấu trúc khác nhau.

### 5.2. Chọn cách chia thư mục

Có hai cách tổ chức phổ biến. Tổ chức theo lớp gom những thành phần có vai trò tương tự vào cùng nơi. Tổ chức theo tính năng gom các thành phần cùng phục vụ một chức năng của sản phẩm.

| Cách tổ chức | Ví dụ | Điểm thuận lợi | Cần lưu ý |
|---|---|---|---|
| Theo lớp | `screens/`, `models/`, `services/` | Dễ nhận ra loại mã cần tìm | Một tính năng có thể nằm rải ở nhiều thư mục |
| Theo tính năng | `features/tasks/`, `features/profile/` | Mã liên quan một chức năng ở gần nhau | Cần thống nhất cấu trúc con để tránh mỗi tính năng một kiểu |

Giả sử ứng dụng có danh sách công việc và hồ sơ người dùng. Với cách theo lớp, màn hình của hai chức năng có thể cùng ở `screens`, còn dữ liệu cùng ở `models`. Với cách theo tính năng, bạn có thể đặt `task_screen.dart`, `task.dart` và `task_service.dart` trong `features/tasks`, còn mã hồ sơ trong `features/profile`. Cả hai cách đều hợp lệ; chọn cách mà nhóm có thể áp dụng nhất quán.

### 5.3. Import và export

**Import** (nhập thư viện) cho phép một tệp Dart sử dụng khai báo công khai từ tệp hoặc package khác. **Export** (xuất thư viện) làm cho khai báo của thư viện khác xuất hiện qua một tệp trung gian. Dart dùng từ khóa `import` và `export`.

```dart
// lib/features/tasks/task.dart
class Task {
  const Task(this.title);
  final String title;
}
```

```dart
// lib/features/tasks/task_screen.dart
import 'task.dart';

Task createExampleTask() => const Task('Ôn Dart');
```

Đường dẫn tương đối như `task.dart` thích hợp khi hai tệp ở gần nhau. Với mã trong `lib`, có thể dùng đường dẫn package như `package:ten_goi/features/tasks/task.dart`. Tên gói thường được khai báo trong `pubspec.yaml`. Dùng đường dẫn package giúp đường dẫn import ít phụ thuộc vị trí tương đối của tệp gọi.

Một tệp thư viện có thể dùng `export 'src/task.dart';` để cung cấp API công khai qua một điểm vào. Tên bắt đầu bằng dấu gạch dưới trong Dart là riêng tư trong phạm vi thư viện, nên không thể dùng `export` để biến chúng thành API công khai.

### 5.4. `pubspec.yaml` và package

**Package** (gói Dart/Flutter) là đơn vị mã có thể được dự án sử dụng; package có thể cung cấp chức năng, tài nguyên hoặc công cụ. Tệp `pubspec.yaml` mô tả tên và thông tin dự án, ràng buộc SDK, dependency, tài nguyên và một số cấu hình khác. Cú pháp YAML dựa vào thụt lề, vì vậy cần giữ cấu trúc thụt lề nhất quán.

**Dependency** (phụ thuộc) là package mà dự án cần để chạy hoặc phát triển. `dependencies` thường dành cho package dùng trong ứng dụng; `dev_dependencies` dành cho công cụ phục vụ phát triển và kiểm thử, chẳng hạn công cụ sinh mã hoặc kiểm thử.

```yaml
name: task_notes
description: A small Flutter application.
environment:
  sdk: ^3.0.0
dependencies:
  flutter:
    sdk: flutter
  collection: ^1.18.0
dev_dependencies:
  flutter_test:
    sdk: flutter
```

Các con số ở ví dụ là ràng buộc phiên bản minh họa, không phải khuyến nghị phiên bản hiện hành. Khi thêm package, hãy xem tài liệu package và khả năng tương thích với SDK, rồi khai báo trong nhóm phù hợp. Có thể chạy `flutter pub add ten_package` để thêm dependency; sau đó công cụ cập nhật cấu hình và tải các phụ thuộc cần thiết. Cũng có thể sửa `pubspec.yaml` rồi chạy `flutter pub get`.

### 5.5. Ràng buộc và khóa phiên bản

Một ràng buộc như `^1.2.3` cho phép bộ giải dependency chọn phiên bản tương thích trong phạm vi mà cú pháp caret quy định, thường là các bản cập nhật không làm thay đổi phiên bản tương thích chính theo quy tắc package. Kết quả giải phụ thuộc cụ thể được ghi trong `pubspec.lock`. Với ứng dụng, thường nên đưa tệp khóa này vào quản lý mã nguồn để các môi trường cài cùng tập phiên bản đã được giải. Với package thư viện có thể được nhiều ứng dụng phụ thuộc, cách quản lý tệp khóa có thể khác; hãy theo quy ước dự án.

Không nên nhầm ràng buộc trong `pubspec.yaml` với phiên bản chính xác đã được chọn. Ràng buộc nói những phiên bản nào được phép; tệp khóa lưu kết quả bộ giải chọn. Khi nâng package, đọc thay đổi và kiểm tra ứng dụng tương thích, thay vì cập nhật một cách mù quáng.

### 5.6. Tách widget và giữ mã dễ đọc

**Widget** (thành phần giao diện Flutter) là khối cấu thành cây giao diện. Khi một widget có nhiều phần giao diện hoặc nhiều trách nhiệm, tách một phần thành widget riêng có tên rõ nghĩa sẽ giúp người đọc hiểu cấu trúc và cho phép tái sử dụng. Tách widget không tự động làm cho mọi mã tốt hơn: chia quá nhỏ có thể khiến người đọc phải nhảy qua nhiều tệp để hiểu một màn hình.

```dart
class TaskTile extends StatelessWidget {
  const TaskTile({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return ListTile(title: Text(title));
  }
}
```

Tên `TaskTile` cho biết mục đích của thành phần. Giữ hàm `build` tập trung vào bố cục, dùng tên biến và hàm diễn đạt ý nghĩa, và tránh lặp cùng một đoạn giao diện là những cách thực tế để mã dễ đọc. Chi tiết về cây widget và vòng đời sẽ được học trong bài về widget.

### 5.7. Luồng liên kết giữa các phần

```mermaid
flowchart TD
  A["pubspec.yaml"] --> B["Dependency được khai báo"]
  B --> C["Bộ giải package"]
  C --> D["pubspec.lock"]
  E["Tệp Dart"] --> F["import thư viện"]
  F --> G["Widget hoặc logic ứng dụng"]
```

Sơ đồ tóm tắt hai việc liên quan nhưng khác nhau: cấu hình và khóa package giúp xác định mã phụ thuộc; câu lệnh import giúp một tệp sử dụng khai báo của thư viện.

## 6. Giải thích chi tiết

Cấu trúc thư mục tốt làm giảm công sức tìm kiếm và giúp ranh giới trách nhiệm nhìn thấy được. Với dự án nhỏ, một số thư mục theo lớp có thể đủ rõ. Khi tính năng phát triển độc lập, nhóm có thể chuyển sang tổ chức theo tính năng hoặc kết hợp hai cách: chia phần lớn theo tính năng, bên trong có `data`, `widgets` hoặc `screens` khi thật sự cần. Không có cấu trúc duy nhất phù hợp mọi dự án; quan trọng là người khác có thể đoán được nơi đặt mã mới.

`import` tạo quan hệ sử dụng giữa thư viện. Nếu một màn hình nhập trực tiếp nhiều chi tiết nội bộ từ nhiều nơi, việc đổi cấu trúc có thể khiến nhiều tệp phải sửa. Có thể tạo một tệp export làm điểm vào cho API công khai của một tính năng, nhưng đừng dùng export hàng loạt để che đi cấu trúc khó hiểu. Các thư viện cần có ranh giới rõ và chỉ công khai những gì người gọi thực sự cần.

> [!TIP] Đặt tên rõ
> Hãy đặt tên tệp theo nội dung chính, chẳng hạn `task_repository.dart` cho lớp truy cập dữ liệu công việc. Khi mở danh sách tệp, người đọc nên đoán được vai trò của nó mà không cần mở từng tệp.

Package bên ngoài tiết kiệm công viết lại chức năng phổ biến, nhưng cũng thêm mã cần cập nhật và tương thích. Trước khi thêm package, xác định chức năng cần dùng, đọc cách dùng và ràng buộc SDK, rồi cân nhắc package có được duy trì phù hợp với nhu cầu dự án hay không. Khi dùng package có liên quan nền tảng, cần xác nhận nó hỗ trợ các nền tảng ứng dụng sẽ nhắm đến.

> [!WARNING] Tránh cập nhật mù
> Thay đổi ràng buộc dependency có thể làm bộ giải chọn phiên bản khác và ảnh hưởng mã hiện có. Xem thay đổi, chạy kiểm tra phù hợp và ghi nhận tệp khóa theo quy ước dự án trước khi chia sẻ thay đổi.

Tệp `pubspec.yaml` là cấu hình mà công cụ đọc, nên lỗi thụt lề hoặc đặt khóa sai vị trí có thể làm quá trình phân tích thất bại. Tên package và tên thư mục phải được viết nhất quán trong đường dẫn import. Khi đổi cấu trúc, cập nhật các import và kiểm tra những điểm vào liên quan.

## 7. Ví dụ minh họa

Giả sử bạn xây dựng ứng dụng ghi chú công việc. Màn hình danh sách đang chứa cả giao diện từng hàng, mô hình công việc và hàm tạo dữ liệu mẫu. Hãy sắp xếp lại theo tính năng như sau:

1. Tạo `lib/features/tasks/` để gom phần thuộc tính năng công việc.
2. Đặt mô hình `Task` trong `task.dart`, rồi import từ màn hình cần dùng. Lý do: mô hình không còn bị trộn với cách trình bày.
3. Tách phần hiển thị một hàng thành `task_tile.dart`, nhận `title` qua tham số. Lý do: màn hình danh sách tập trung bố trí các hàng, còn widget hàng tập trung hiển thị một công việc.
4. Nếu màn hình cần package ngoài, khai báo package trong `dependencies` của `pubspec.yaml`, chạy `flutter pub get` và xem lại thay đổi của `pubspec.lock`.
5. Dùng đường dẫn package ổn định cho tệp trong `lib`, ví dụ `package:task_notes/features/tasks/task.dart`, sau khi xác nhận tên `task_notes` là tên dự án trong cấu hình.

Sau khi tách, màn hình vẫn chịu trách nhiệm trình bày danh sách, `Task` mô tả dữ liệu, còn `TaskTile` trình bày một mục. Đây là phân chia theo trách nhiệm bên trong một tính năng; không cần tạo thêm lớp hoặc tệp nếu chúng chưa giải quyết vấn đề thực tế.

## 8. Thực hành

Tạo trên giấy cấu trúc cho một ứng dụng Flutter có tính năng hồ sơ và danh sách công việc. Chưa cần viết toàn bộ ứng dụng. Chọn tổ chức theo tính năng hoặc theo lớp, rồi ghi vị trí của mô hình công việc, widget hàng công việc, màn hình hồ sơ và tệp khai báo dependency.

- [ ] Vẽ ít nhất hai thư mục con bên trong `lib`.
- [ ] Ghi một ví dụ đường dẫn import hợp lý cho mô hình công việc.
- [ ] Ghi package dùng khi chạy vào đúng nhóm trong `pubspec.yaml`.
- [ ] Giải thích một widget nào nên tách riêng và vì sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách hợp lý là tạo `lib/features/tasks/` và `lib/features/profile/`. Có thể đặt `task.dart`, `task_tile.dart` và `tasks_screen.dart` trong thư mục công việc; đặt `profile_screen.dart` trong thư mục hồ sơ. Từ tệp thuộc tính năng, có thể import `task.dart` bằng đường dẫn tương đối, hoặc dùng `package:ten_goi/features/tasks/task.dart` với `ten_goi` thay bằng tên package thực tế trong `pubspec.yaml`. Package cần cho ứng dụng chạy được ghi ở `dependencies`. Tách `TaskTile` khi hàng công việc có bố cục hoặc hành vi riêng, để màn hình danh sách dễ đọc hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `dependencies` với `dev_dependencies`** — package cần khi ứng dụng chạy thuộc `dependencies`; công cụ chỉ phục vụ phát triển thường thuộc `dev_dependencies`.
- **Nhầm ràng buộc phiên bản với phiên bản đã khóa** — `pubspec.yaml` nêu phạm vi cho phép; `pubspec.lock` ghi kết quả giải cụ thể.
- **Nhầm `import` với `export`** — `import` cho tệp hiện tại dùng khai báo; `export` chuyển tiếp khai báo qua thư viện khác.
- **Nhầm tách càng nhiều widget càng tốt** — chỉ tách khi tên và ranh giới làm ý định rõ hơn hoặc tạo phần có thể tái sử dụng.

## 10. Giải thích bằng lời của bạn

1. Một thư mục theo tính năng giúp bạn tìm mã liên quan ra sao?
2. `pubspec.yaml` và `pubspec.lock` khác nhau ở điểm nào?
3. Khi nào một widget nên được tách khỏi widget cha?
4. Bạn sẽ chọn đường dẫn import nào cho tệp trong `lib`, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Tệp nào thường khai báo dependency của dự án Flutter?

A. `pubspec.yaml`  
B. `main.dart`  
C. `analysis_options.yaml`  
D. `README.md`  

**Đáp án:** A. **Giải thích:** `pubspec.yaml` khai báo dependency và cấu hình package; các tệp còn lại không phải tệp khai báo dependency chính.

### Câu 2

Mục tiêu chính của tổ chức mã theo tính năng là gì?

A. Đặt mọi lớp cùng loại vào một thư mục bất kể chức năng  
B. Gom mã phục vụ cùng một chức năng vào gần nhau  
C. Xóa nhu cầu dùng import trong Dart  
D. Đưa mọi mã ứng dụng vào `main.dart`  

**Đáp án:** B. **Giải thích:** Cách theo tính năng giúp các phần liên quan một chức năng ở gần nhau; nó không loại bỏ import và không yêu cầu một tệp duy nhất.

### Câu 3

Những phát biểu nào đúng về quản lý package trong Flutter? (chọn nhiều)

A. `flutter pub get` giúp lấy các dependency đã khai báo  
B. `pubspec.lock` mô tả phạm vi phiên bản cho phép khai báo  
C. `dev_dependencies` thường chứa công cụ phục vụ phát triển  
D. Package ngoài không bao giờ cần xem xét khả năng tương thích nền tảng  

**Đáp án:** A, C. **Giải thích:** Lệnh lấy dependency đã khai báo và `dev_dependencies` dành cho công cụ phát triển; phạm vi phiên bản ở `pubspec.yaml`, còn khả năng tương thích cần được xem xét.

### Câu 4

Đúng hay sai: `export` có thể làm cho một tên riêng tư bắt đầu bằng dấu gạch dưới trở thành API công khai của thư viện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên bắt đầu bằng dấu gạch dưới là riêng tư trong phạm vi thư viện Dart; `export` không biến tên đó thành công khai.

### Câu 5

Tệp `task_screen.dart` cần dùng lớp `Task` được khai báo trong `task.dart` cùng thư mục. Cách nào trực tiếp nhất?

A. Dùng `export` trong `task_screen.dart` thay cho khai báo phụ thuộc  
B. Đặt lớp `Task` trong `pubspec.lock`  
C. Thêm `task.dart` vào `dev_dependencies`  
D. Viết `import 'task.dart';` trong `task_screen.dart`  

**Đáp án:** D. **Giải thích:** `import` cho phép tệp màn hình dùng khai báo trong tệp cùng thư mục; ba lựa chọn còn lại dùng sai vai trò của cú pháp hoặc tệp cấu hình.

### Câu 6

Giả sử widget danh sách chứa bố cục của từng hàng công việc lặp lại và khó đọc. Bạn nên làm gì trước?

A. Gộp thêm mọi màn hình vào widget danh sách  
B. Xóa tên biến để giảm số dòng  
C. Cân nhắc tách hàng thành widget có tên và tham số rõ ràng  
D. Chuyển toàn bộ giao diện sang `pubspec.yaml`  

**Đáp án:** C. **Giải thích:** Widget hàng riêng có thể làm rõ trách nhiệm và tái sử dụng; cấu hình package không phải nơi viết giao diện.

### Câu 7

Vì sao một ứng dụng thường đưa `pubspec.lock` vào quản lý mã nguồn?

**Đáp án:** Tệp này ghi lại kết quả giải phiên bản dependency cụ thể, giúp các môi trường cài đặt ứng dụng dùng tập phiên bản nhất quán hơn.

## 12. Tóm tắt kiến thức

- `lib` thường chứa mã Dart của ứng dụng; thư mục nền tảng và kiểm thử có vai trò riêng.
- Có thể tổ chức mã theo lớp hoặc theo tính năng; hãy chọn cấu trúc nhất quán, phù hợp cách tìm mã của nhóm.
- `import` dùng khai báo từ thư viện khác; `export` chuyển tiếp API công khai qua thư viện.
- `pubspec.yaml` khai báo dependency và cấu hình; `pubspec.lock` ghi phiên bản đã được giải.
- Tách widget khi ranh giới có tên rõ làm giao diện dễ đọc hoặc hỗ trợ tái sử dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Tài liệu Dart về libraries và packages.
- Tài liệu Flutter về package và dependency.
- Tài liệu YAML về cú pháp và thụt lề.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Dart và kiến trúc ứng dụng](./05-on-tap-dart-va-kien-truc-ung-dung.md) để kết nối các khái niệm Dart, Future, cấu trúc ứng dụng và package trước khi chuyển sang giao diện.
