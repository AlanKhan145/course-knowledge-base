---
id: "flutter-dart--04"
title: "Bắt đầu dự án Flutter và công cụ phát triển"
description: "Cài Flutter SDK, kiểm tra công cụ, tạo dự án và chạy ứng dụng trên thiết bị để bắt đầu vòng lặp phát triển."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "sdk", "cong-cu-phat-trien"]
objectives:
  - "Giải thích vai trò của Flutter SDK, IDE và flutter doctor."
  - "Liệt kê các bước tạo và đọc cấu trúc dự án Flutter mới."
  - "So sánh việc chạy ứng dụng trên emulator và thiết bị thật."
  - "Vận dụng hot reload trong vòng lặp sửa và chạy ứng dụng."
prerequisites:
  - "Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành"
assessment: true
---

# Bắt đầu dự án Flutter và công cụ phát triển

> [!SUMMARY] Tóm tắt nhanh
> Bài này đưa bạn từ một máy chưa thiết lập Flutter đến dự án đầu tiên đang chạy. Hiểu vai trò của từng công cụ giúp bạn xử lý lỗi môi trường và thử thay đổi giao diện có chủ đích.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Flutter giúp dùng một codebase để phát triển ứng dụng cho nhiều nền tảng, nhưng máy lập trình vẫn cần bộ công cụ phù hợp. Bạn sẽ cài Flutter SDK, chọn nơi viết mã, kiểm tra môi trường và tạo dự án mẫu. Tiếp đó, bạn chạy ứng dụng trên emulator hoặc thiết bị thật để quan sát kết quả. Đây là bước nối từ hiểu nền tảng sang thực hành; bài sau sẽ bắt đầu học cú pháp Dart.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Flutter SDK, IDE và `flutter doctor`.
- [ ] Liệt kê các bước tạo và đọc cấu trúc dự án Flutter mới.
- [ ] So sánh việc chạy ứng dụng trên emulator và thiết bị thật.
- [ ] Vận dụng hot reload trong vòng lặp sửa và chạy ứng dụng.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Nền tảng Flutter hỗ trợ và giới hạn build theo hệ điều hành](./03-nen-tang-flutter-ho-tro-va-gioi-han-build-theo-he.md). Hãy nhớ Flutter hỗ trợ nhiều nền tảng nhưng việc build ứng dụng đích có thể phụ thuộc hệ điều hành của máy. Ngoài ra, Flutter là framework và Dart là ngôn ngữ bạn dùng để viết mã.

## 4. Thử đoán trước

1. Vì sao cài trình soạn thảo thôi chưa đủ để chạy một dự án Flutter?
2. Khi `flutter doctor` báo thiếu một công cụ, điều đó có nhất thiết nghĩa là Flutter SDK đã hỏng không?
3. Sửa một dòng giao diện có phải lúc nào cũng cần khởi động lại ứng dụng từ đầu?

## 5. Kiến thức cốt lõi

### 5.1. SDK và các công cụ phát triển

**Software Development Kit (SDK)** là bộ công cụ phát triển. Flutter SDK gồm lệnh `flutter`, công cụ Dart đi kèm và các thành phần cần thiết để tạo, phân tích, kiểm thử hoặc build ứng dụng Flutter. Cài SDK nghĩa là đặt bộ công cụ này ở vị trí ổn định và cấu hình để hệ điều hành tìm được lệnh `flutter`.

**IDE** (môi trường phát triển tích hợp) hoặc trình soạn thảo mã là nơi bạn mở dự án, sửa tệp, xem lỗi và dùng các tiện ích Flutter. Có thể dùng Visual Studio Code hoặc Android Studio cùng tiện ích Flutter/Dart phù hợp. IDE hỗ trợ thao tác, còn SDK thực hiện các lệnh Flutter; hai thứ liên quan nhưng không đồng nhất.

### 5.2. Kiểm tra môi trường bằng flutter doctor

Sau khi cài SDK, mở terminal (cửa sổ nhập lệnh) và chạy:

```bash
flutter doctor
```

Lệnh này kiểm tra những thành phần Flutter nhận diện được, chẳng hạn SDK, công cụ Android, thiết bị và công cụ nền tảng khác. Kết quả giúp chỉ ra phần nào đã sẵn sàng và phần nào cần cấu hình thêm. Nhu cầu phụ thuộc nền tảng: nếu đang học Android, thiếu công cụ chỉ dành cho iOS không ngăn bạn chạy Android.

### 5.3. Tạo dự án đầu tiên

Chọn thư mục cha dùng để lưu bài tập, rồi tạo dự án với tên chữ thường và dấu gạch dưới:

```bash
flutter create ung_dung_dau_tien
cd ung_dung_dau_tien
```

Lệnh đầu tạo thư mục dự án cùng mã khởi đầu và cấu hình nền tảng. Lệnh thứ hai chuyển terminal vào thư mục đó. Có thể mở thư mục này trong IDE; hãy mở đúng thư mục gốc chứa `pubspec.yaml` để tiện ích nhận diện dự án.

### 5.4. Cấu trúc thư mục cần nhận ra

| Thành phần | Vai trò ban đầu |
|---|---|
| `lib/` | Mã Dart chính của ứng dụng; điểm bắt đầu thường ở `lib/main.dart`. |
| `pubspec.yaml` | Tên dự án, cấu hình và khai báo package, tài nguyên. |
| `test/` | Nơi đặt kiểm thử Dart/Flutter. |
| `android/` | Cấu hình và phần tích hợp riêng cho Android. |
| `ios/` | Cấu hình và phần tích hợp riêng cho iOS. |
| `web/`, `windows/`, `macos/`, `linux/` | Cấu hình nền tảng tương ứng khi dự án có các nền tảng đó. |

Phần lớn lúc mới học, bạn sẽ làm việc trong `lib/`. Không cần sửa mọi thư mục nền tảng ngay khi tạo ứng dụng. `pubspec.yaml` là tệp cấu hình, không phải nơi viết giao diện.

### 5.5. Chọn emulator hoặc thiết bị thật

**Emulator** (trình mô phỏng thiết bị) tạo một thiết bị ảo trên máy tính để chạy ứng dụng. Nó hữu ích khi chưa có điện thoại phù hợp hoặc cần thử cấu hình màn hình khác. Thiết bị thật cho phép quan sát hành vi trên phần cứng thực, nhưng cần bật tùy chọn nhà phát triển và gỡ lỗi USB trên Android, hoặc cấu hình tin cậy và công cụ phù hợp trên iOS.

Sau khi có thiết bị khả dụng, kiểm tra bằng `flutter devices`. Khi terminal đang ở thư mục dự án, chạy:

```bash
flutter run
```

Nếu có nhiều thiết bị, chọn thiết bị đích theo hướng dẫn của công cụ hoặc chỉ định thiết bị bằng tùy chọn `-d` cùng mã thiết bị. Việc chạy iOS cần môi trường macOS như đã học ở bài trước.

### 5.6. Hot reload và vòng lặp phát triển

**Hot reload** (nạp lại nóng) áp dụng thay đổi mã vào ứng dụng đang chạy trong lúc phát triển, thường giúp quan sát thay đổi giao diện nhanh. Sau khi `flutter run` khởi chạy, sửa mã rồi yêu cầu hot reload bằng phím `r` trong terminal đang chạy Flutter; trong IDE có thể dùng lệnh hot reload tương ứng.

```mermaid
flowchart LR
  A["Sửa mã trong lib"] --> B["Hot reload hoặc chạy lại"]
  B --> C["Quan sát trên thiết bị"]
  C --> D["Kiểm tra kết quả"]
  D --> A
```

## 6. Giải thích chi tiết

Cài SDK và cài IDE giải quyết hai phần khác nhau. IDE giúp bạn làm việc với mã thuận tiện, trong khi SDK cung cấp lệnh và quy trình để tạo, chạy hoặc build ứng dụng. Nếu terminal báo không tìm thấy lệnh `flutter`, thường cần kiểm tra lại đường dẫn SDK trong cấu hình PATH (danh sách vị trí hệ điều hành tìm chương trình), rồi mở terminal mới.

`flutter doctor` là công cụ chẩn đoán, không tự sửa mọi cấu hình. Đọc từng dòng kết quả và xử lý những mục liên quan tới nền tảng bạn đang nhắm tới. Ví dụ, người học Android cần Android SDK và một emulator hoặc thiết bị Android; người học iOS cần máy Mac và công cụ Apple tương ứng. Điều này gắn với giới hạn build theo hệ điều hành đã nêu trong bài trước.

> [!TIP] Kiểm tra từng bước
> Sau khi cài SDK, chạy `flutter doctor` trước khi tạo dự án. Nếu có vấn đề, xử lý từng mục rồi chạy lại để biết thay đổi đã có tác dụng chưa.

Emulator dễ đặt lại và thuận tiện cho việc học, nhưng tiêu thụ tài nguyên máy tính và không thể đại diện đầy đủ cho mọi đặc điểm phần cứng. Thiết bị thật giúp thử cảm ứng, cảm biến và hành vi thực tế, nhưng thao tác kết nối và cấu hình có thể khác theo hệ điều hành. Có thể bắt đầu bằng emulator rồi xác nhận trên thiết bị thật khi cần.

Hot reload phù hợp với nhiều thay đổi mã trong lúc phát triển, đặc biệt là nội dung giao diện. Tuy nhiên, có thay đổi cần khởi động lại ứng dụng hoặc build lại, chẳng hạn thay đổi cấu hình nền tảng hay một số trạng thái khởi tạo. Nếu kết quả không phản ánh đúng mã mới, thử hot restart hoặc dừng rồi chạy lại. Hot reload không thay thế việc kiểm thử và build bản phát hành.

> [!WARNING] Chọn đúng thư mục
> Trước khi chạy lệnh, xác nhận terminal đang ở thư mục dự án có `pubspec.yaml`. Chạy lệnh ở thư mục cha có thể khiến Flutter báo không tìm thấy dự án.

## 7. Ví dụ minh họa

Giả sử Mai dùng Windows, muốn tạo ứng dụng ghi chú và chạy thử trên điện thoại Android.

1. Mai cài Flutter SDK vào thư mục ổn định, cấu hình PATH để terminal gọi được `flutter`. Lý do: các lệnh tạo và chạy dự án cần truy cập công cụ SDK.
2. Mai cài Android Studio để có công cụ Android và emulator, đồng thời dùng VS Code hoặc Android Studio để sửa mã. Lý do: IDE không thay thế công cụ Android cần cho việc chạy ứng dụng.
3. Mai chạy `flutter doctor`, đọc mục Android, hoàn tất phần còn thiếu liên quan rồi kiểm tra lại. Lý do: cần biết môi trường đã sẵn sàng trước khi tìm lỗi trong mã.
4. Mai chạy `flutter create ung_dung_ghi_chu`, vào thư mục bằng `cd ung_dung_ghi_chu` và mở thư mục đó trong IDE. Lý do: Flutter tạo cấu trúc dự án chuẩn để bắt đầu.
5. Mai mở emulator hoặc kết nối điện thoại Android, xác nhận thiết bị bằng `flutter devices`, rồi chạy `flutter run`. Lý do: ứng dụng cần một đích chạy cụ thể.
6. Mai sửa `lib/main.dart`, dùng hot reload và quan sát. Nếu thay đổi không xuất hiện, Mai kiểm tra terminal và thử khởi động lại ứng dụng. Lý do: lỗi có thể do thay đổi cần restart hoặc do đang sửa nhầm tệp.

## 8. Thực hành

Tạo dự án `thuc_hanh_flutter`, kiểm tra môi trường và chạy ứng dụng khởi đầu trên một emulator hoặc thiết bị Android.

- [ ] Chạy `flutter doctor` và ghi lại mục cần xử lý cho Android.
- [ ] Tạo dự án, mở đúng thư mục gốc trong IDE.
- [ ] Tìm `lib/main.dart` và `pubspec.yaml`.
- [ ] Chạy `flutter devices`, sau đó chạy ứng dụng bằng `flutter run`.
- [ ] Thay đổi một dòng hiển thị trong `lib/main.dart` và thử hot reload.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể thực hiện theo trình tự:

```bash
flutter doctor
flutter create thuc_hanh_flutter
cd thuc_hanh_flutter
flutter devices
flutter run
```

Mở `lib/main.dart` trong IDE và sửa nội dung giao diện có sẵn, sau đó yêu cầu hot reload. Nếu chưa có thiết bị liệt kê, khởi động emulator hoặc kết nối thiết bị rồi chạy lại `flutter devices`. Những mục `flutter doctor` báo thiếu cần được xử lý theo nền tảng Android đang dùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm IDE với Flutter SDK** — IDE là nơi sửa mã; SDK cung cấp lệnh và công cụ Flutter.
- **Nhầm `flutter doctor` với trình sửa lỗi tự động** — lệnh này chẩn đoán và gợi ý phần cần cấu hình.
- **Nhầm emulator với thiết bị thật** — emulator là thiết bị ảo chạy trên máy tính; điện thoại thật dùng phần cứng thực.
- **Nhầm hot reload với khởi động lại hoàn toàn** — hot reload áp dụng thay đổi nhanh nhưng một số thay đổi cần restart hoặc chạy lại.

## 10. Giải thích bằng lời của bạn

1. Flutter SDK gồm những công cụ nào và giúp gì cho dự án?
2. Vì sao nên kiểm tra `flutter doctor` trước khi gỡ lỗi ứng dụng?
3. Khi nào bạn chọn emulator, khi nào chọn thiết bị thật?
4. Mô tả vòng lặp sửa mã, hot reload và quan sát kết quả.

## 11. Câu hỏi ôn tập

### Câu 1

Flutter SDK có vai trò nào trong quy trình phát triển?

A. Cung cấp lệnh và công cụ để tạo, chạy và build ứng dụng Flutter.  
B. Chỉ lưu các biểu tượng và hình ảnh mà ứng dụng dùng khi chạy.  
C. Thay thế hoàn toàn IDE và mọi công cụ nền tảng cần thiết.  
D. Chỉ dùng để đổi màu giao diện trong mã Dart.  

**Đáp án:** A. **Giải thích:** SDK cung cấp công cụ Flutter và Dart phục vụ quy trình phát triển; IDE và công cụ nền tảng vẫn có vai trò riêng.

### Câu 2

`flutter doctor` chủ yếu giúp người phát triển làm gì?

A. Tạo màn hình giao diện và tự viết mã Dart cho dự án.  
B. Kiểm tra môi trường phát triển và chỉ ra các thành phần cần cấu hình.  
C. Phát hành ứng dụng lên cửa hàng ứng dụng mà không cần bước khác.  
D. Thay đổi hệ điều hành để phù hợp với nền tảng đang build.  

**Đáp án:** B. **Giải thích:** Đây là lệnh chẩn đoán môi trường; nó không tự viết ứng dụng hay phát hành sản phẩm.

### Câu 3

Đâu là thư mục thường chứa mã Dart chính của ứng dụng Flutter mới?

A. `test/`  
B. `android/`  
C. `lib/`  
D. `ios/`  

**Đáp án:** C. **Giải thích:** Mã ứng dụng thường được viết trong `lib/`, với điểm bắt đầu thường là `lib/main.dart`.

### Câu 4

Mai đã mở dự án Flutter trong IDE nhưng terminal báo không tìm thấy lệnh `flutter`. Nguyên nhân nào nên kiểm tra trước?

A. Tên mọi tệp Dart có viết hoa hay không.  
B. Ứng dụng có quá nhiều màn hình hay không.  
C. Thiết bị Android có đủ dung lượng lưu trữ hay không.  
D. Flutter SDK đã được cài và đường dẫn của nó có trong PATH chưa.  

**Đáp án:** D. **Giải thích:** Terminal cần tìm được SDK qua PATH; mở dự án trong IDE không tự bảo đảm cấu hình lệnh hệ thống.

### Câu 5

Khi ứng dụng đang chạy, nhà phát triển sửa nội dung giao diện trong mã Dart. Hành động nào thường cho phép xem thay đổi nhanh trong phiên phát triển? (chọn nhiều)

A. Yêu cầu hot reload trong terminal hoặc IDE.  
B. Xóa toàn bộ thư mục dự án trước mỗi lần quan sát.  
C. Dùng hot restart nếu loại thay đổi cần khởi tạo lại ứng dụng.  
D. Chỉ đổi tên thư mục `test/` để làm mới giao diện.  

**Đáp án:** A, C. **Giải thích:** Hot reload áp dụng nhiều thay đổi nhanh; hot restart dùng khi cần khởi tạo lại trạng thái. Hai thao tác còn lại không giúp cập nhật giao diện.

### Câu 6

Đúng hay sai: Emulator là thiết bị ảo chạy trên máy tính, còn thiết bị thật dùng phần cứng của điện thoại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Emulator mô phỏng thiết bị; thiết bị thật là điện thoại vật lý.

### Câu 7

Vì sao mở đúng thư mục gốc dự án khi làm việc trong IDE và terminal?

**Đáp án:** Thư mục gốc chứa `pubspec.yaml` và cấu trúc dự án để công cụ Flutter nhận diện dự án. Nếu chạy lệnh từ thư mục không phù hợp, Flutter có thể không tìm thấy cấu hình cần thiết.

## 12. Tóm tắt kiến thức

- Flutter SDK cung cấp lệnh và công cụ; IDE hỗ trợ viết và quản lý mã.
- `flutter doctor` kiểm tra môi trường và chỉ ra phần cần cấu hình theo nền tảng.
- Dự án mới có mã chính trong `lib/`, cấu hình trong `pubspec.yaml` và thư mục nền tảng riêng.
- Ứng dụng có thể chạy trên emulator hoặc thiết bị thật sau khi thiết bị được nhận diện.
- Hot reload hỗ trợ vòng lặp sửa và quan sát; một số thay đổi cần restart hoặc chạy lại.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Flutter SDK
- Dart SDK
- Flutter project structure
- Flutter hot reload

## 14. Bài học tiếp theo

Tiếp tục với [Dart căn bản cho người mới](./05-dart-can-ban-cho-nguoi-moi.md) để đọc và viết những câu lệnh Dart đầu tiên trong dự án vừa tạo.
